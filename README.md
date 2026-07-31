# 🎀 My Birthday Registry

A cozy, scrapbook-style birthday gift registry. Friends can reserve a
gift so no two people buy the same thing — no accounts needed, and no
one else ever sees who reserved what.

Built with Next.js (App Router), Tailwind CSS, and Firebase — 100% free
to run on the free tiers of Firebase (Spark plan) and Vercel (Hobby plan).

## 1. Install dependencies

```bash
npm install
```

## 2. Create a free Firebase project

1. Go to https://console.firebase.google.com → **Add project** (free, no credit card).
2. In the project, go to **Build → Firestore Database → Create database** (start in production mode).
3. Go to **Build → Authentication → Sign-in method** → enable **Google**.
4. Go to **Project settings → General → Your apps → Add app → Web**, copy the config values.

## 3. Configure environment variables

```bash
cp .env.local.example .env.local
```

Fill in the Firebase config values, your birthday date, and the email
address(es) that should have admin access (must match a Google account
you'll sign in with).

## 4. Lock down Firestore with the included security rules

Open `firestore.rules`, replace `REPLACE_WITH_YOUR_ADMIN_EMAIL@example.com`
with your real admin email, then in the Firebase console go to
**Firestore Database → Rules** and paste the contents of `firestore.rules`
in, then **Publish**.

These rules are what actually make reservations safe and atomic — they
only allow a public (logged-out) visitor to flip a gift from
`reserved: false` to `reserved: true`, and nothing else. Everything else
(adding/editing/deleting gifts, admin "force unreserve") requires you to
be signed in as an allow-listed admin email.

## 5. Run it locally

```bash
npm run dev
```

Visit `http://localhost:3000`. Until you've added gifts in Firestore,
the wishlist section falls back to the sample gifts in
`data/gifts.sample.js` so the page still looks complete.

## 6. Add your real gifts

Go to `http://localhost:3000/admin/login`, sign in with your admin
Google account, and use **+ add a gift** to add each item. Feel free to
copy values out of `data/gifts.sample.js` as a starting template.

## 7. Deploy for free on Vercel

1. Push this project to a GitHub repo.
2. Go to https://vercel.com → **Add New Project** → import the repo.
3. Add the same environment variables from `.env.local` in the Vercel
   project settings.
4. Deploy. That's it — Vercel's Hobby plan and Firebase's Spark plan are
   both free.

## Fun extras already wired in

- **Confetti on reserve** (`lib/confetti.js`, uses `canvas-confetti`) —
  fires the moment a reservation succeeds.
- **Thank-you overlay** (`components/ThankYouOverlay.js`) — replaces
  the plain toast after a successful reservation with a small "thank
  you for making my birthday special 💗" moment.
- **Link previews** — `app/opengraph-image.js` auto-generates a preview
  card (used when the link is shared on WhatsApp/iMessage/etc.). Update
  `metadataBase` in `app/layout.js` to your real deployed URL once you
  have one, or swap in a static photo instead — see the comment at the
  top of `opengraph-image.js`.

## Personalizing the site (photos & content)

Everything currently shown is placeholder — drop your own files into
`public/images/` with these exact names and they'll appear automatically
(no code changes needed). Anything you don't provide yet just falls
back to a matching emoji, so nothing breaks in the meantime.

| File | Used for | Suggested size |
|---|---|---|
| `public/images/hero-photo.jpg` | Your photo in the hero section | square-ish, 800×800+ |
| `public/images/about-photo-1.jpg`, `about-photo-2.jpg`, `about-photo-3.jpg` | Draggable photo stack in About Me — add/remove entries in `ABOUT_PHOTOS` in `components/AboutMe.js` | square-ish, 800×800+ |
| `public/images/hero-cake.png` | Cake sticker in hero | transparent PNG, ~200×200 |
| `public/images/hero-duck.png` | Duck sticker in hero | transparent PNG, ~200×200 |
| `public/images/hero-balloon.png` | Balloon sticker in hero | transparent PNG, ~200×200 |
| `public/images/hero-bunny.png` | Bunny sticker in hero | transparent PNG, ~200×200 |
| `public/images/how-it-works/browse.png` | "browse" step icon | transparent PNG, ~120×120 |
| `public/images/how-it-works/pick.png` | "pick one" step icon | transparent PNG, ~120×120 |
| `public/images/how-it-works/buy.png` | "buy it your way" step icon | transparent PNG, ~120×120 |
| `public/images/how-it-works/done.png` | "that's it!" step icon | transparent PNG, ~120×120 |
| `public/images/footer-duck.png` | Duck in "can't find a gift?" section | transparent PNG, ~120×120 |

Bio text, the "things i love" list, and the birthday note live as plain
constants at the top of `components/AboutMe.js` — edit them directly.

The polaroid in About Me is an interactive stack (drag a photo away, or
click it, to cycle to the next one) built with `components/Stack.js`
from React Bits, powered by the `motion` package already listed in
`package.json` — just run `npm install` and it's ready.

## How reserving & unreserving works

- Guests sign in with **Google** (any Google account — this is separate
  from the admin allow-list) before reserving or unreserving a gift.
  Clicking "gift this" while signed out triggers the Google sign-in
  popup automatically, then completes the reservation.
- `lib/gifts.js` → `reserveGift()` uses a Firestore **transaction**
  across two documents: it flips `gifts/{id}.reserved` to `true` and
  creates a `reservations/{id}` doc recording *only* the guest's uid.
  If two guests click "gift this" on the same item at nearly the same
  moment, only one transaction succeeds — the other gets a friendly
  "someone just claimed this" error and the UI refreshes.
- `unreserveGift()` only succeeds if the signed-in guest's uid matches
  the `reservedBy` field on that gift's reservation doc — enforced by
  `firestore.rules`, not just the UI, so it can't be bypassed.
- **Nobody can see who reserved a gift** — not other guests, and not
  you as the admin. The `reservations` collection is structured so a
  document is only readable by the exact account that created it
  (`firestore.rules` → `allow get: if resource.data.reservedBy ==
  request.auth.uid`). The `gifts` collection never stores an identity
  at all. This is what keeps the surprise intact while still letting
  someone undo their own reservation later, from any device.
- As admin, you can still **force-unreserve** a gift from the
  dashboard if needed (e.g. someone's plans changed and they can't
  come back to undo it themselves) — this clears the reservation
  without ever reading who made it.

## Project structure

```
app/
  page.js              → home page (assembles all sections)
  admin/page.js         → admin dashboard (protected)
  admin/login/page.js   → admin Google sign-in
components/             → UI building blocks (Hero, WishlistGrid, GiftCard, ...)
components/admin/       → admin-only components (GiftForm)
lib/firebase.js         → Firebase app/auth/firestore init
lib/gifts.js            → all gift read/write logic incl. the reservation transaction
data/gifts.sample.js    → fallback + starter data
firestore.rules         → security rules enforcing safe, anonymous reservations
```

## Customizing the look

- Colors & fonts live in `tailwind.config.js` (`blush`, `lilac`, `butter`, `sage`).
- The hero illustration is currently an emoji placeholder in
  `components/Hero.js` — swap it for real artwork by adding an image to
  `public/images/` and rendering it with `next/image`.
- Section order is controlled entirely in `app/page.js`.
