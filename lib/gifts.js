import {
  collection,
  doc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  runTransaction,
  serverTimestamp,
  orderBy,
  query,
} from 'firebase/firestore';
import { db } from './firebase';

const GIFTS_COLLECTION = 'gifts';

/**
 * Fetch all gifts, ordered by priority (lower number = shown first).
 * Public callers never receive reservedBy/reservationToken fields here
 * because we strip them below — the client never needs to know who
 * reserved a gift, only whether it's taken.
 */
export async function getGifts() {
  const q = query(collection(db, GIFTS_COLLECTION), orderBy('priority', 'asc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((docSnap) => {
    const data = docSnap.data();
    // Never leak the reservation token to the public gift list.
    const { reservationToken, ...publicFields } = data;
    return { id: docSnap.id, ...publicFields };
  });
}

/**
 * Reserve a gift atomically.
 *
 * Why a transaction: without it, two visitors could both read
 * "reserved: false" at the same time and both write "reserved: true",
 * resulting in a double-booked gift. runTransaction re-reads the doc
 * inside the transaction and Firestore automatically retries if another
 * write happened in between, so only one reservation can ever win.
 *
 * Returns a `reservationToken` the caller should save in localStorage
 * so the same visitor can later undo their own reservation without
 * an account.
 */
export async function reserveGift(giftId) {
  const giftRef = doc(db, GIFTS_COLLECTION, giftId);
  const reservationToken = crypto.randomUUID();

  await runTransaction(db, async (transaction) => {
    const snap = await transaction.get(giftRef);
    if (!snap.exists()) {
      throw new Error('This gift no longer exists.');
    }
    if (snap.data().reserved) {
      throw new Error('Oops — someone just claimed this gift!');
    }
    transaction.update(giftRef, {
      reserved: true,
      reservedAt: serverTimestamp(),
      reservationToken, // used only to let the same visitor self-undo
    });
  });

  return reservationToken;
}

/**
 * Undo a reservation, but only if the caller presents the same token
 * that was generated when the reservation was made. This lets a
 * visitor free up a gift they reserved by mistake, without any login.
 */
export async function unreserveGiftWithToken(giftId, token) {
  const giftRef = doc(db, GIFTS_COLLECTION, giftId);
  await runTransaction(db, async (transaction) => {
    const snap = await transaction.get(giftRef);
    if (!snap.exists()) return;
    const data = snap.data();
    if (data.reservationToken !== token) {
      throw new Error('This reservation can only be undone from the device that made it.');
    }
    transaction.update(giftRef, {
      reserved: false,
      reservedAt: null,
      reservationToken: null,
    });
  });
}

// ---- Admin-only operations (guarded by Firestore security rules + UI auth check) ----

export async function addGift(giftData) {
  return addDoc(collection(db, GIFTS_COLLECTION), {
    ...giftData,
    reserved: false,
    reservedAt: null,
    reservationToken: null,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function updateGift(giftId, giftData) {
  const giftRef = doc(db, GIFTS_COLLECTION, giftId);
  return updateDoc(giftRef, { ...giftData, updatedAt: serverTimestamp() });
}

export async function deleteGift(giftId) {
  const giftRef = doc(db, GIFTS_COLLECTION, giftId);
  return deleteDoc(giftRef);
}

/** Admin "force unreserve" — no token required, used from the dashboard. */
export async function adminUnreserveGift(giftId) {
  const giftRef = doc(db, GIFTS_COLLECTION, giftId);
  return updateDoc(giftRef, {
    reserved: false,
    reservedAt: null,
    reservationToken: null,
    updatedAt: serverTimestamp(),
  });
}
