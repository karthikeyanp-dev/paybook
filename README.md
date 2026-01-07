# Payment Collection PWA

A mobile-first Progressive Web App for recording customer payments. Built for field agents with fat-thumb-friendly UI and offline support.

## Features

- **3-tap payment recording**: Customer picker → numeric keypad → confirm
- **Offline-first**: Works without internet, syncs automatically
- **Role-based access**: Admins manage, collectors collect
- **Edit & approval**: Collectors can edit, admins approve
- **Dark mode**: Matches system preferences, toggleable
- **PWA**: Installable, works offline, splash screen
- **Firebase backend**: Auth, Firestore, Storage, Cloud Functions

## Tech Stack

- **Frontend**: React 18, Vite, TypeScript
- **UI**: Tailwind CSS, Headless UI, Heroicons
- **State**: Zustand (auth/theme), React Query (data)
- **Backend**: Firebase (Auth, Firestore, Storage, Functions)
- **PWA**: VitePWA, Workbox
- **Forms**: React Hook Form, Zod validation

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Firebase

Create `.env.local` from `.env.example` and fill in your Firebase config:

```bash
cp .env.example .env.local
# Edit .env.local with your Firebase credentials
```

### 3. Initialize Firebase

```bash
firebase login
firebase init
```

Select:

- Firestore
- Storage
- Hosting
- Functions

### 4. Deploy Security Rules & Indexes

```bash
firebase deploy --only firestore
```

### 5. Create First Admin

```bash
node scripts/createFirstAdmin.js "Admin Name"
```

See [docs/first-admin-setup.md](docs/first-admin-setup.md) for details.

### 6. Run Development Server

```bash
npm run dev
```

### 7. Build for Production

```bash
npm run build
firebase deploy --only hosting
```

## Project Structure

```
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── AddPayment.tsx
│   │   ├── CustomerPicker.tsx
│   │   ├── NumericKeypad.tsx
│   │   ├── PaymentList.tsx
│   │   └── ...
│   ├── hooks/          # Custom React hooks
│   │   └── useAuth.ts
│   ├── lib/            # Firebase and utilities
│   │   ├── firebase.ts
│   │   └── firestore.ts
│   ├── store/          # Zustand stores
│   │   └── index.ts
│   ├── types/          # TypeScript types
│   │   └── index.ts
│   ├── utils/          # Helper functions
│   │   └── index.ts
│   ├── App.tsx
│   └── main.tsx
├── functions/
│   └── src/
│       └── index.ts    # Cloud Functions
├── docs/              # Documentation
├── firebase.json       # Firebase configuration
├── firestore.rules     # Security rules
├── firestore.indexes.json
└── storage.rules
```

## User Roles

### Admin

- Manage customers, invoices, collectors
- View all payments
- Approve/reject payment edits
- Full dashboard access

### Collector

- Record payments (3-tap flow)
- Edit own payments (requires approval)
- View only own payments
- Mobile-optimized UI

## Documentation

- [First Admin Setup](docs/first-admin-setup.md)
- [Firestore Rules & Indexes](docs/firestore-rules.md)
- [Collector Quick Start](docs/collector-quick-start.md) - Print this for field agents!

## Development

### Run Locally

```bash
npm run dev
```

### Run Firebase Emulators

```bash
firebase emulators:start
```

### Test

```bash
npm run test
```

### Lint

```bash
npm run lint
```

## Deployment

### Production Build

```bash
npm run build
```

Output in `dist/` directory.

### Deploy All

```bash
firebase deploy
```

### Deploy Specific Services

```bash
firebase deploy --only hosting
firebase deploy --only firestore
firebase deploy --only functions
```

## Environment Variables

Required in `.env.local`:

```bash
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

## Contributing

This is a private application. For issues or feature requests, contact the project owner.

## License

Copyright 2026. All rights reserved.

---

**Version 1.0** | Last Updated: 2026-01-07
