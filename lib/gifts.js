import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  writeBatch,
  runTransaction,
  serverTimestamp,
  orderBy,
  query,
} from 'firebase/firestore';
import { db } from './firebase';

const GIFTS_COLLECTION = 'gifts';
// Reservations live in their own collection, keyed by giftId, so that
// WHO reserved a gift is never part of the publicly-readable gift
// document. Security rules only let a reservation doc be read by the
// account that created it — not other guests, and not the admin —
// which is what keeps the birthday surprise intact.
const RESERVATIONS_COLLECTION = 'reservations';

/**
 * Fetch all gifts, ordered by priority (lower number = shown first).
 * These documents only ever contain public fields (title, price,
 * reserved status, etc.) — never an identity.
 */
export async function getGifts() {
  const q = query(collection(db, GIFTS_COLLECTION), orderBy('priority', 'asc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
}

/**
 * Reserve a gift atomically, tied to the signed-in guest's uid.
 *
 * Why a transaction: without it, two guests could both read
 * "reserved: false" at the same time and both write "reserved: true".
 * runTransaction re-reads both docs inside the transaction and Firestore
 * retries automatically if something changed, so only one reservation
 * can ever win — the loser gets a friendly error instead.
 */
export async function reserveGift(giftId, uid) {
  const giftRef = doc(db, GIFTS_COLLECTION, giftId);
  const reservationRef = doc(db, RESERVATIONS_COLLECTION, giftId);

  await runTransaction(db, async (transaction) => {
    const giftSnap = await transaction.get(giftRef);
    if (!giftSnap.exists()) throw new Error('This gift no longer exists.');
    if (giftSnap.data().reserved) throw new Error('Oops — someone just claimed this gift!');

    transaction.update(giftRef, { reserved: true, reservedAt: serverTimestamp() });
    transaction.set(reservationRef, { reservedBy: uid, reservedAt: serverTimestamp() });
  });
}

/**
 * Undo a reservation. Only succeeds if `uid` matches the account that
 * made the original reservation — enforced both here and, more
 * importantly, by the Firestore security rules server-side.
 */
export async function unreserveGift(giftId, uid) {
  const giftRef = doc(db, GIFTS_COLLECTION, giftId);
  const reservationRef = doc(db, RESERVATIONS_COLLECTION, giftId);

  await runTransaction(db, async (transaction) => {
    const reservationSnap = await transaction.get(reservationRef);
    if (!reservationSnap.exists() || reservationSnap.data().reservedBy !== uid) {
      throw new Error('This can only be undone by the account that reserved it.');
    }
    transaction.update(giftRef, { reserved: false, reservedAt: null });
    transaction.delete(reservationRef);
  });
}

/**
 * Check whether the signed-in guest is the one who reserved a given
 * gift. Relies on security rules denying the read for anyone else's
 * reservation doc — a permission-denied error just means "not yours".
 */
export async function isReservedByMe(giftId, uid) {
  if (!uid) return false;
  try {
    const snap = await getDoc(doc(db, RESERVATIONS_COLLECTION, giftId));
    return snap.exists() && snap.data().reservedBy === uid;
  } catch {
    return false;
  }
}

// ---- Admin-only operations (guarded by Firestore security rules + UI auth check) ----

export async function addGift(giftData) {
  return addDoc(collection(db, GIFTS_COLLECTION), {
    ...giftData,
    reserved: false,
    reservedAt: null,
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

/**
 * Admin "force unreserve" — doesn't need to know (and never reads) who
 * reserved it, just clears the gift and the reservation record.
 */
export async function adminUnreserveGift(giftId) {
  const batch = writeBatch(db);
  batch.update(doc(db, GIFTS_COLLECTION, giftId), {
    reserved: false,
    reservedAt: null,
    updatedAt: serverTimestamp(),
  });
  batch.delete(doc(db, RESERVATIONS_COLLECTION, giftId));
  return batch.commit();
}
