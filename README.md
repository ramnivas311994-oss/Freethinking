# NS Makkal Connect (Community Hub)

A centralized, scalable digital platform for regional communities (currently branded for the Tamil community in Nova Scotia). This platform replaces scattered WhatsApp and Facebook groups with a dedicated, premium mobile-first hub.

## 🚀 Tech Stack Highlights
- **Frontend Framework:** React 18 powered by Vite.
- **Styling:** Custom, premium CSS architecture with dynamic glassmorphism and ambient CSS animations.
- **Backend & Auth:** Firebase (Google Sign-In + Firestore Database).
- **Icons:** Lucide React.

## 🏗️ What Was Built So Far
We successfully migrated the codebase from a static vanilla HTML prototype into a dynamic, component-based React application:

1. **Authentication Structure**
   - Implemented `AuthModal.jsx` utilizing `react-firebase-hooks`.
   - Wired up Google Sign-In with Firebase Auth.
   - Connected Firestore to automatically store a user's profile (`email`, `displayName`, `photoURL`, `uid`) in a `users` collection upon successful login.

2. **UI & UX "Hub" Overhaul**
   - Built a **Hero Section** banner to welcome users and ground the design.
   - Restructured the Feed layout into a dynamic, responsive Grid (Masonry-style) that utilizes full desktop screens while stacking flawlessly on mobile.
   - Designed a global Floating Action Button (FAB) for future post creation.

3. **Multi-Community "Franchise" Architecture**
   - Created `src/config.js` to decouple the branding from the core logic. 
   - **Why?** The long-term vision is to serve both the Tamil and Kerala communities without sharing databases. When deploying for the Malayalam community, developers simply clone this repository, change the configuration file variable to `NS Malayalee Connect`, inject their own separate Firebase config keys, and deploy! Zero code rewrite required.

## 💻 Local Development Setup

To run this project locally, follow these steps:

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Firebase Configuration:**
   Ensure the `src/services/firebase.js` file contains a valid Firebase `firebaseConfig` object pointing to your active cloud project.

## 🔮 Next Features Road Map
- [ ] Connect the "Create Post" FAB to push valid listings to a `posts` collection in Firestore.
- [ ] Implement query listeners in `App.jsx` to dynamically fetch the Firestores posts instead of `mockData.js`.
- [ ] Add category chips for deeper filtering in the Marketplace.
