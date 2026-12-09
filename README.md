# CampusEats

**BICS 3301 – Cross-Platform Software Development | IIUM**

**Student ID:** 2417185

**My restaurant:** Jackal's Corner

## Live Demo

**Live website:** https://campuseats-2417185-bc510.web.app

**GitHub repository:** https://github.com/majdiahmadi/campuseats-2417185

CampusEats is deployed on Firebase Hosting and can be accessed using a desktop or mobile browser without running a local development server.

CampusEats is a food ordering app I have been building throughout my React practical labs. Students can browse campus restaurants, choose food, add items to a cart, place sample orders, and track their order status in real time. Vendors can manage their restaurants, menus, orders, and Daily Specials, while administrators can manage vendor approvals.

I started with a simple React interface and gradually added routing, shared cart state, Firebase Authentication, Cloud Firestore, role-based permissions, performance improvements, automated testing, and cloud deployment.

This is still a **coursework project**, not a real food delivery or payment service.

## What the app can do

### Browse restaurants and menus

- View approved restaurants, opening hours, menu items, and prices in RM.
- Open a separate page for each restaurant.
- Load vendors and menu items from Cloud Firestore using live `onSnapshot()` listeners.
- See menu or restaurant changes without refreshing the page.
- Display restaurant availability and menu item availability.
- Show loading and error messages when data cannot be loaded.

### Shopping cart and checkout

- Add food to the cart, change quantities, and remove items.
- See the total item count and price automatically.
- Keep the cart after refreshing the browser using `localStorage`.
- Fill in a name, mahallah, and pickup time with form validation.
- Save completed orders to Firestore, with one order document per vendor.
- Clear the cart only after Firestore confirms the order was saved.

### Accounts and protected pages

- Register with a name, email, and password.
- Log in with email/password or Google.
- Log out securely.
- Show the signed-in user's name in the Header.
- Restore the login session when the page refreshes.
- Redirect guests to the login page when they attempt to access protected pages.
- Maintain user profiles in Firestore.
- Support student, vendor, and administrator roles.
- Restrict access to vendor and administrator pages based on user roles.

### Orders and live status

- View orders belonging to the current signed-in student.
- Track orders through four stages:

  **Received → Preparing → Ready → Collected**

- Watch order status changes without refreshing the page.
- Change the pickup time or cancel an order while its status is Received.
- Use Firestore Security Rules to restrict unauthorized order access and modifications.

### Vendor dashboard

- View orders belonging to the vendor's restaurant.
- Update customer order statuses.
- Manage menu items.
- Update menu item availability.
- Change restaurant opening availability.
- Configure the Daily Special and its countdown deadline.
- Clear or replace the current Daily Special.
- Receive live Firestore updates.

### Administrator features

- View vendor applications.
- Approve vendor applications.
- Manage vendor approvals and user roles.
- Restrict administrative functionality to authorized administrator accounts.

## My personal feature: Daily Special

My matric number ends in **5**, so my assigned personal feature is **Daily Special with Countdown**.

I chose **Jackal's Signature Chicken Chop** from Jackal's Corner.

### Feature development

In Week 3, I implemented a countdown that ended at 10:00 PM using the device's local time.

In Week 5, I made the special available only to signed-in users and added a personalized greeting using their name.

In Week 6, I changed the feature so that its deadline and availability are controlled by Firestore rather than being hardcoded.

In Week 7, I added vendor-side management and Firestore Security Rules to restrict unauthorized changes to the feature.

In Week 8, I extracted the countdown calculation and formatting into a pure function in `src/features.js` and added three deterministic unit tests using Vitest fake timers.

### How the feature works

- `special: true` identifies the menu item as the current Daily Special.
- `specialEndsAt` is a Firestore Timestamp that controls the countdown.
- The countdown updates every second.
- The countdown displays an expired message when it reaches zero.
- Changes to the deadline are received through the live Firestore listener.
- Guests see a message asking them to log in.
- Signed-in users receive a personalized greeting.
- Vendors can select an available menu item and configure its deadline.
- Vendors can clear or replace an existing Daily Special.
- Firestore Security Rules prevent unauthorized users from modifying menu documents.

For my restaurant, the original Daily Special is stored at:

```text
vendors/2417185-jackals-corner/menu/2417185-jc-1
```

The vendor can subsequently select a different menu item as the Daily Special.

## Technologies I used

- **React and JavaScript (JSX)** — Application components and interface logic.
- **Vite** — Development server and production builds.
- **React Router** — Navigation, dynamic routes, and protected pages.
- **React Context** — Shared authentication and shopping cart state.
- **Custom React Hooks** — Reusable application logic and Firestore subscriptions.
- **Firebase Authentication** — User registration, login, and session management.
- **Cloud Firestore** — Restaurants, menus, user profiles, and orders.
- **Firestore Security Rules** — Database access control.
- **Firebase Hosting** — Public deployment of the application.
- **Firebase CLI** — Hosting and security rules deployment.
- **localStorage** — Shopping cart persistence.
- **Vitest** — Automated unit and component testing.
- **React Testing Library** — Testing React components and user interactions.
- **jsdom** — Browser-like environment for automated tests.
- **Oxlint** — JavaScript and React code linting.
- **CSS** — Application styling and responsive layouts.
- **Git and GitHub** — Version control and weekly checkpoints.

## How to run the project locally

### 1. Requirements

- Node.js and npm.
- Git.
- A Firebase project with a registered Web application.
- Firebase Authentication enabled for Email/Password and Google.
- A Cloud Firestore database in the same Firebase project.

### 2. Clone and install

```powershell
git clone https://github.com/majdiahmadi/campuseats-2417185.git
cd campuseats-2417185
npm install
```

### 3. Set up Firebase

Create a `.env.local` file beside `package.json`.

Copy the Firebase Web application configuration from:

Firebase Console → Project Settings → General → Your apps → Web app configuration.

```dotenv
VITE_FIREBASE_API_KEY=YOUR_API_KEY
VITE_FIREBASE_AUTH_DOMAIN=YOUR_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET=YOUR_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID=YOUR_SENDER_ID
VITE_FIREBASE_APP_ID=YOUR_APP_ID
```

Keep `.env.local` out of Git.

These Web configuration values identify the Firebase project. They do not replace proper authentication and Firestore Security Rules.

Never put Firebase service account keys or other private credentials in Vite environment variables.

For local Google sign-in, make sure the development hostname is permitted in Firebase Authentication's authorized domains.

### 4. Start the application

```powershell
npm run dev
```

Open the local URL displayed by Vite, normally:

```text
http://localhost:5173/
```

### 5. Load sample restaurants into Firestore

For a new development database, open:

```text
http://localhost:5173/seed
```

The seed page reads the sample restaurant data from:

```text
public/api/vendors.json
```

It writes restaurant documents and menu subcollections to Firestore.

The seed page is available only in development builds. Authorized Firestore permissions are still required to write the data.

The existing deployed Firebase project already contains restaurant and menu data, so reseeding is not necessary.

Do not reseed an existing database without checking whether restaurant ownership, approvals, or menu information could be affected.

### 6. Check the code

Run the linter:

```powershell
npm run lint
```

Run the automated tests:

```powershell
npm run test:run
```

Start Vitest in watch mode:

```powershell
npm run test
```

Create a production build:

```powershell
npm run build
```

Preview the production build locally:

```powershell
npm run preview
```

A successful build does not automatically prove that every application feature works. Browser testing and Firestore permission testing are also important.

## Firebase Hosting deployment

CampusEats is deployed using Firebase Hosting.

### Firebase project information

- **Project name:** campuseats-2417185
- **Project ID:** campuseats-2417185-bc510
- **Live URL:** https://campuseats-2417185-bc510.web.app
- **Hosting directory:** `dist`
- **Security rules:** `firestore.rules`
- **Firebase CLI version used:** 15.35.0

### 1. Install Firebase CLI

```powershell
npm install -g firebase-tools
```

### 2. Authenticate with Firebase

```powershell
firebase login
```

### 3. View available projects

```powershell
firebase projects:list
```

### 4. Initialize Firebase Hosting

For a new project configuration, run:

```powershell
firebase init hosting
```

Select the existing Firebase project and configure:

- Public directory: `dist`
- Single-page application: Yes
- Automatic GitHub deployments: No
- Overwrite existing application files: No

This repository already contains the Firebase configuration, so initialization is not required again unless the deployment configuration needs to be changed.

### 5. Firebase configuration

The `firebase.json` file contains:

```json
{
  "hosting": {
    "public": "dist",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  },
  "firestore": {
    "rules": "firestore.rules"
  }
}
```

The SPA rewrite allows React Router to handle direct URLs and browser refreshes without returning Firebase Hosting 404 errors.

The `.firebaserc` file identifies the default Firebase project.

```json
{
  "projects": {
    "default": "campuseats-2417185-bc510"
  }
}
```

### 6. Deploy the application

The deployment script is configured in `package.json`:

```json
"deploy": "npm run build && firebase deploy"
```

Before deployment, verify the active Firebase project and run the automated checks.

```powershell
firebase use
npm run lint
npm run test:run
```

Deploy the application:

```powershell
npm run deploy
```

This command:

1. Builds the React application.
2. Generates production files in `dist/`.
3. Compiles the Firestore Security Rules.
4. Uploads the application to Firebase Hosting.
5. Publishes the Firestore Security Rules.
6. Releases the new application version.

Deployment requires authorized access to the selected Firebase project.

### Deployment results

The initial Week 8 deployment completed successfully on 9 December 2026.

- Production build completed in 661 ms.
- 157 modules were transformed.
- Nine production files were uploaded.
- Firestore Security Rules compiled successfully.
- Firestore Security Rules were published.
- Firebase Hosting released the new application version.

The build produced a warning about the main JavaScript bundle exceeding 500 kB. This did not prevent deployment and remains an opportunity for future performance improvements.

The initial deployment preceded the Part B4 countdown refactoring. Redeploy the updated application after the regression checks to keep Firebase Hosting in sync with the final code.

## Application architecture

```text
Student / Vendor / Administrator
              |
              v
       Firebase Hosting
              |
              v
       React Application
              |
      +-------+-------+
      |               |
      v               v
 React Router    React Context
      |               |
      v               v
 Application     Authentication
    Pages         and Cart State
      |
      v
 Custom Hooks and Services
      |
      +------------------+
      |                  |
      v                  v
Firebase Auth      Cloud Firestore
                         |
                         v
               Firestore Security Rules
                         |
                         v
              Users, Vendors, Menus,
                     and Orders
```

The application uses React for its frontend and Firebase for authentication, database services, and deployment.

Custom hooks and service functions help separate interface components from database operations.

## Main project files

```text
campuseats-2417185/
├── public/
│   └── api/
│       └── vendors.json
├── src/
│   ├── __tests__/
│   │   ├── validation.test.js
│   │   ├── MenuItemCard.test.jsx
│   │   ├── ProtectedRoute.test.jsx
│   │   └── features.test.js
│   ├── components/
│   │   ├── DailySpecial.jsx
│   │   ├── SpecialManager.jsx
│   │   ├── CheckoutForm.jsx
│   │   ├── MenuItemCard.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── OrderActions.jsx
│   │   ├── OrderStatus.jsx
│   │   └── ...
│   ├── context/
│   │   ├── AuthProvider.jsx
│   │   ├── CartProvider.jsx
│   │   └── ...
│   ├── hooks/
│   │   ├── useAuth.js
│   │   ├── useCart.js
│   │   ├── useVendors.js
│   │   ├── useVendor.js
│   │   ├── useMyOrders.js
│   │   └── ...
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── VendorPage.jsx
│   │   ├── CartPage.jsx
│   │   ├── OrdersPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── AdminPage.jsx
│   │   ├── SeedPage.jsx
│   │   └── NotFoundPage.jsx
│   ├── services/
│   │   ├── vendors.js
│   │   ├── orders.js
│   │   └── ...
│   ├── features.js
│   ├── validation.js
│   ├── setupTests.js
│   ├── App.jsx
│   └── firebase.js
├── docs/
│   └── m2/
├── .firebaserc
├── .gitignore
├── firebase.json
├── firestore.rules
├── package.json
├── package-lock.json
├── vite.config.js
├── AI_USAGE.md
├── EXPLAIN.md
├── REFLECTION.md
└── README.md
```

This structure shows the main application files and directories rather than every file in the repository.

## Pages and routes

- `/` — Browse approved restaurants and the Daily Special.
- `/vendor/:id` — View a restaurant and its live menu.
- `/login` — Sign in to the application.
- `/register` — Create a new account.
- `/cart` — Shopping cart and checkout for signed-in users.
- `/orders` — Order history and order actions for signed-in users.
- `/dashboard` — Restaurant management for authorized vendors.
- `/admin` — Administrative functionality for authorized administrators.
- `/seed` — Development-only sample data initialization.
- `*` — Application Not Found page.

Protected pages redirect unauthorized users according to the application's authentication and role requirements.

React Router handles frontend navigation, while Firestore Security Rules independently enforce database permissions.

## Firestore database structure

```text
users/{uid}
vendors/{vendorId}
    └── menu/{itemId}
orders/{orderId}
```

### Users collection

Stores user profiles and role information associated with Firebase Authentication accounts.

Supported application roles:

- Student
- Vendor
- Administrator

### Vendors collection

Stores restaurant information, including restaurant ownership, approval status, opening hours, and availability.

Each restaurant has its own menu subcollection.

### Menu subcollection

Stores menu information, including:

- Item name.
- Description.
- Price.
- Category.
- Availability.
- Daily Special status.
- Daily Special expiration timestamp.

### Orders collection

Stores placed orders and their associated student and vendor information.

Each order contains a snapshot of the purchased menu items and their prices so historical order information is preserved even when the restaurant changes its menu later.

Orders can be queried using the student's Firebase UID or the associated vendor owner's UID.

### Shopping cart storage

The shopping cart continues to use `localStorage`, allowing it to persist when the user refreshes the current browser.

Placed orders are stored in Cloud Firestore.

The shopping cart is not synchronized between multiple devices.

## Authentication and security

Firebase Authentication identifies users, while Firestore Security Rules determine which database documents they are allowed to access or modify.

Hiding buttons or protecting React routes alone is not sufficient database security.

The Week 7 implementation introduces database-level access restrictions.

### Student permissions

- Read their own user profile.
- Browse approved restaurants and menus.
- Create their own orders.
- Read their own orders.
- Modify pickup times for their Received orders.
- Cancel their Received orders.
- Cannot assign themselves an administrator or vendor role through ordinary profile updates.
- Cannot modify another student's orders.
- Cannot modify another vendor's menu.

### Vendor permissions

- Access their associated restaurant.
- Manage menu documents belonging to their restaurant.
- Change restaurant availability.
- Configure the Daily Special.
- Read orders associated with their restaurant ownership.
- Update the status field of associated orders.
- Cannot independently change their restaurant approval status or ownership.

### Administrator permissions

- Access administrative functionality.
- Manage user roles.
- Manage vendor approvals.
- Manage restaurant and menu documents according to the implemented rules.

### Security verification

Security Rules Playground tests and direct unauthorized Firestore requests were used during Week 7 to check the implemented permissions.

One of the checks attempted to modify a menu item's price using an unauthorized student account. Firestore rejected the request with a missing or insufficient permissions error.

The existing rules provide coursework-level access control. Additional field validation and business-rule enforcement would be required for a real production ordering system.

## Performance improvements

Week 8 introduces several React performance improvements.

### React.memo

`MenuItemCard` uses `React.memo` to reduce unnecessary component re-renders when its props have not changed.

### useCallback

Cart action functions use `useCallback` to maintain stable function references where appropriate.

These functions include actions for adding, updating, removing, and clearing cart items.

### useMemo

The Cart Context value uses `useMemo` to avoid unnecessarily recreating the context object when its dependencies have not changed.

### Lazy loading

Selected application pages use lazy loading through React's `lazy()` and `Suspense`.

These include:

- Vendor Dashboard.
- Admin Page.
- Development Seed Page.

The production build generates separate JavaScript chunks for these pages.

The development-only Seed route is disabled in production, although its JavaScript chunk is still generated by the current build configuration. Database permissions remain independently enforced by Firestore Security Rules.

### React Profiler

React DevTools Profiler was used to compare rendering behaviour before and after the optimization.

Two observed cart-update commits showed:

- Before optimization: approximately 5 ms.
- After optimization: approximately 2 ms.
- Reduction in the observed commit duration: approximately 60%.

These results represent individual profiling observations rather than an average performance benchmark.

## Automated testing

Week 8 introduces automated testing using Vitest and React Testing Library.

### Testing tools

- Vitest
- jsdom
- React Testing Library
- Testing Library Jest DOM
- Testing Library User Event

### Checkout validation tests

The checkout validation logic is extracted into a reusable function.

The tests check:

- Valid checkout information produces no errors.
- Empty required fields produce validation errors.
- Pickup times outside the allowed range are rejected.

### MenuItemCard tests

The component tests check:

- Food item names and prices render correctly.
- Clicking Add to Cart calls the provided callback.
- Sold-out items cannot be added to the cart.

### ProtectedRoute tests

The route tests check:

- Guests are redirected to the login page.
- Authenticated users can access protected content.

### Daily Special tests

The Daily Special countdown logic is extracted into a pure function called `getDailySpecialCountdown()` in `src/features.js`. The React component reads the Firestore Timestamp and passes the deadline and current time to the function.

The tests use `vi.useFakeTimers()` and `vi.setSystemTime()` to provide a controlled and deterministic current time.

The tests verify:

- A countdown with 2 hours and 5 minutes remaining displays `02:05:00`.
- A countdown with 45 seconds remaining displays `00:00:45`.
- An expired countdown returns `00:00:00` and an expired state.
- Remaining time does not become negative after the deadline.

### Current test results

The Week 8 automated test suite contains four test files and eleven tests:

- `validation.test.js` — 3 tests.
- `MenuItemCard.test.jsx` — 3 tests.
- `ProtectedRoute.test.jsx` — 2 tests.
- `features.test.js` — 3 tests.

The initial eight tests and the three new Daily Special tests passed in their respective runs. The complete regression suite is expected to report 4 passing test files and 11 passing tests; the combined result is recorded in the final test screenshot.

The tests cover checkout validation, component rendering, user interactions, authentication-based route protection, and Daily Special countdown calculations.

### Run the tests

```powershell
npm run test:run
```

For continuous testing during development:

```powershell
npm run test
```

## My progress through the labs

### Week 1 — React fundamentals

- Set up the React project using Vite.
- Created the initial application interface.
- Learned JSX and reusable components.

### Week 2 — Props, state, and events

- Created reusable menu components.
- Implemented state management.
- Added interactive Add to Cart functionality.

### Week 3 — Data and forms

- Loaded restaurant and menu information from JSON.
- Implemented cart quantities.
- Added checkout form validation.
- Implemented the initial Daily Special countdown.

### Week 4 — Routing and shared state

- Added React Router.
- Implemented Context for shared application state.
- Created reusable custom hooks.
- Added shopping cart persistence using localStorage.

### Week 5 — Firebase Authentication

- Added user registration and login.
- Implemented Google sign-in.
- Added protected routes.
- Restored authentication sessions.
- Personalized the Daily Special feature.

### Week 6 — Cloud Firestore

- Replaced static restaurant data with Firestore data.
- Implemented live Firestore listeners.
- Saved placed orders to Firestore.
- Implemented live order status tracking.
- Added order modification and cancellation.
- Replaced the hardcoded Daily Special deadline with a Firestore Timestamp.

### Week 7 — Security and vendor management

- Added Firestore user profiles and roles.
- Implemented vendor applications and approvals.
- Added vendor dashboard functionality.
- Added administrator functionality.
- Implemented Firestore Security Rules.
- Tested allowed and denied database operations.
- Implemented vendor-controlled Daily Special management.

### Week 8 — Performance, testing, and deployment

- Added React component memoization.
- Stabilized cart callback references using `useCallback`.
- Optimized the Cart Context value using `useMemo`.
- Implemented lazy loading for selected pages.
- Compared rendering performance using React Profiler.
- Configured Vitest and React Testing Library.
- Extracted checkout validation into a reusable pure function.
- Extracted Daily Special countdown logic into `src/features.js`.
- Implemented deterministic countdown tests using Vitest fake timers.
- Implemented eleven automated tests across four test files.
- Configured Firebase Hosting.
- Published Firestore Security Rules.
- Successfully deployed the application.
- Performed live authentication, ordering, vendor management, deep-link, refresh, and mobile browser checks.
- Captured Milestone 2 evidence.

## Testing and evidence

The application is evaluated using automated testing, manual browser testing, Firestore permission testing, and deployment verification.

### Functional testing

- Restaurant and menu loading.
- Firebase Authentication.
- Shopping cart functionality.
- Checkout validation.
- Firestore order creation.
- Live order status tracking.
- Order cancellation and modification.
- Vendor dashboard functionality.
- Menu availability updates.
- Daily Special configuration and countdown behaviour.

### Security testing

- Authorized menu updates.
- Unauthorized menu updates.
- Unauthorized role changes.
- Unauthorized access to another student's order.
- Unauthorized cancellation of an order.

### Performance testing

- React Profiler before optimization.
- React Profiler after optimization.
- Production build and JavaScript chunk generation.

### Deployment testing

- Firebase Hosting release.
- Firestore Security Rules deployment.
- Live authentication.
- Live ordering.
- Vendor dashboard access.
- Direct URL navigation.
- Browser refresh behaviour.
- Development-only route restrictions.
- Mobile browser functionality.

## Milestone 2 evidence

Screenshots are stored in:

```text
docs/m2/
```

### Week 6 evidence

```text
fig-1-1-firestore-shop.png
fig-2-0-order-doc.png
fig-3-1-feature-data.png
```

### Week 7 evidence

```text
fig-1-3-vendor-dashboard.png
fig-2-1-playground-allowed.png
fig-2-2-playground-denied.png
fig-2-2-denied-role.png
fig-2-2-denied-other-order.png
fig-2-2-denied-cancel.png
fig-3-2-feature-rule.png
```

### Week 8 evidence

```text
fig-extra-profiler-before.png
fig-extra-profiler-after.png
fig-extra-test-failing.png
fig-1-2-live-url.png
fig-4-1-tests-passing.png
fig-4-2-hosting-console.png
```

## Additional documentation

- [REFLECTION.md](REFLECTION.md) — Weekly learning reflections and development experience.
- [EXPLAIN.md](EXPLAIN.md) — Detailed explanations of application functionality and implementation.
- [AI_USAGE.md](AI_USAGE.md) — Documentation of AI-assisted development, suggestions, corrections, and verification.

## Restaurants and credits

I created **Jackal's Corner** for my personal CampusEats coursework.

I also included sample restaurant data shared by three classmates, preserving their original identifiers and acknowledging their contributions.

### Jackal's Corner

- Student ID: 2417185
- Menu items: 10

### Sarap Pagi

- Student ID: 2415663
- Menu items: 8

### Mahasiswa Vendor

- Student ID: 2410319
- Menu items: 5

### Chef Haddif Expert

- Student ID: 2412181
- Menu items: 8

The original sample JSON contains:

- 4 restaurants.
- 31 menu items.

My restaurant is based in Nilai, Negeri Sembilan, with Western, Pasta, Rice, Drinks, and Desserts on its menu.

## Current limitations

CampusEats is designed for educational purposes and is not a commercial food ordering platform.

Current limitations include:

- No real restaurant integration.
- No online payment gateway.
- No actual food delivery service.
- No live delivery location tracking.
- Shopping cart data is stored locally rather than synchronized across devices.
- Additional server-side business validation would be needed for a commercial system.
- Firestore Security Rules enforce basic access permissions but do not validate every possible order field or business operation.
- Some production JavaScript chunks exceed the recommended bundle size.
- Some dependency security audit warnings remain unresolved.
- Additional automated testing is needed for complete application coverage.
- The application has not undergone a comprehensive production security audit.

## Future improvements

Possible improvements include:

- More comprehensive automated testing.
- Firestore Security Rules testing using the Firebase Emulator Suite.
- Stronger server-side order validation.
- Improved validation of order status transitions.
- Additional database field validation.
- Improved accessibility and responsive design.
- Better JavaScript bundle optimization.
- Further dependency security maintenance.
- More detailed performance benchmarking.
- Cross-device shopping cart synchronization.
- More comprehensive error handling and monitoring.

## Disclaimer

CampusEats is developed as part of BICS 3301 – Cross-Platform Software Development at the International Islamic University Malaysia.

All restaurant information, menu items, prices, and orders are used for coursework and demonstration purposes.

The application is not intended to process real payments or commercial food orders.

---

*I built CampusEats step by step throughout my React practical labs. Each week helped me understand how frontend development, authentication, database management, security, performance optimization, automated testing, and cloud deployment work together in a complete application.*
