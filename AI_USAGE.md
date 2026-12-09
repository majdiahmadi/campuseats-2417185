# AI Usage Log

I used **ChatGPT (OpenAI)** during my CampusEats React labs. I mainly used it to explain things I did not understand, help with errors, and check my work. I still needed to compare the suggestions with my lab instructions and test them in my project.

## Week 1

### Tool used

- ChatGPT (OpenAI)

### What I asked for

I asked how to set up React with Vite, use JSX, and make simple components. I also asked for help when npm could not find `package.json` and when my app tried to load a missing `hero.png` file.

### What I used or changed

- Ran npm commands in the correct folder.
- Removed the starter code I did not need.
- Created `Welcome.jsx` and `CourseInfo.jsx` and added them to `App.jsx`.
- Checked my work against the Week 1 lab sheet.

### One thing AI got wrong

The suggested code still tried to import `hero.png`, even though the file was not there. I fixed `App.jsx` so it used my required components instead.

### What I learned

I learned how to start a React project, write JSX, and split a page into smaller components.

---

## Week 2

### Tool used

- ChatGPT (OpenAI)

### What I asked for

I asked about Git commands, React props and state, and how to make an Add to Cart feature. I also asked for help fixing a syntax error in `vendors.js` and reviewing some of my components.

### What I used or changed

- Fixed the error in `vendors.js`.
- Used `useState()` to store cart items in `App.jsx`.
- Passed the Add to Cart function to other components through props.
- Updated the cart badge in the Header.
- Used Git to check and save my work.

### One thing AI got wrong

At one point, `cartCount` was declared twice in `Header.jsx`. This caused an error. I removed the extra declaration and used the value passed from `App.jsx`.

### What I learned

I learned how props help components communicate, how state changes the screen, and how Git tracks my changes.

---

## Week 3

### Tool used

- ChatGPT (OpenAI)

### What I asked for

I asked for help with Lab 3 Part B, including my own restaurant, JSON data, fetching vendors, cart quantities, checkout validation, and the Daily Special countdown. I also asked about loading errors, missing fields in the vendor data, and lint problems.

### What I used or changed

- Created **Jackal's Corner** with 10 food items in five categories.
- Moved vendor data to `public/api/vendors.json` and removed the old `vendors.js` file.
- Replaced the example restaurants with Jackal's Corner and data shared by three classmates.
- Kept the original IDs for the classmates' restaurants and food items.
- Updated `MenuItemCard.jsx` to handle optional fields such as `description` and `available`.
- Added loading, error, and retry handling when fetching vendors.
- Built cart quantity controls, item removal, total price calculation, and checkout validation.
- Added the Daily Special countdown for Jackal's Signature Chicken Chop.
- Fixed lint issues and checked the production build.

The three classmates' restaurants were Sarap Pagi (8 items), Mahasiswa Vendor (5 items), and Chef Haddif Expert (8 items).

### One thing AI got wrong

At first, the suggestion was to rename an example restaurant. That was not what I needed for the lab. I clarified that I had to make my own restaurant.

I also had trouble because I was editing an old vendor data file while the app was reading `public/api/vendors.json`. I checked the fetch path, updated the correct file, and confirmed the data using PowerShell.

### What I learned

I learned how to fetch JSON data, deal with loading errors, use `reduce()` for cart totals, validate a form, and clean up a countdown timer with `clearInterval()`. I also learned to check the actual file the app is using when something does not appear.

---

## Week 4

### Tool used

- ChatGPT (OpenAI)

### What I asked for

I asked how to add React Router, separate my pages, use Context for the cart, and make custom hooks. I also asked how to save cart and order data with `localStorage` and how to keep my Daily Special working after moving the code.

I asked for help checking the new pages, fixing layout concerns, removing unused files, understanding PowerShell errors, and updating my Git and documentation.

### What I used or changed

- Added routes for Home, Vendor, Cart, Orders, and Not Found.
- Created `Layout.jsx` so the Header and Footer stay on every page.
- Created `useVendors.js`, `useCart.js`, and `useLocalStorage.js`.
- Used `CartProvider.jsx` and `cart-context.js` to share cart and order state.
- Updated `Header.jsx`, `VendorCard.jsx`, and `MenuList.jsx` to use the new setup.
- Kept the existing checkout and quantity controls working.
- Saved cart items and order history in the browser.
- Added the Daily Special to the Home page and linked it to Jackal's Corner.
- Removed the old `components/CartPage.jsx` and a repeated Daily Special heading.
- Checked the app in the browser and ran `npm run lint` and `npm run build`.
- Updated `README.md`, `EXPLAIN.md`, and my reflection.

### One thing AI got wrong

An early plan to replace `App.jsx` did not fully cover what would happen to my Daily Special. I made sure to add it to `HomePage.jsx` before changing the main app structure.

I also found that the Daily Special heading appeared twice. I removed the extra heading without changing the countdown component.

### What I learned

I learned how React Router, Context, and custom hooks fit together. I also learned how to keep data after a refresh and how to move code without losing older features.

I accidentally pasted PowerShell output back into the terminal once, which caused several errors. I learned to copy only the commands and check the project again before assuming something was broken.

### How I checked AI suggestions

I used the suggestions as a guide, but I still compared them with the lab instructions and my own code. I tested the cart, checkout, orders, and countdown after making changes. This showed me why it is important to check AI answers instead of copying everything without testing.

---

## Week 5

### Tool used

- ChatGPT (OpenAI)

### What I asked for

I asked for help understanding Firebase Authentication and how to connect it to my existing CampusEats React application.

I wanted to understand how Firebase works, how to register and log in users, and how to protect pages that should only be accessible after login.

I also asked for help with:

- Setting up Firebase and connecting it using `.env.local`.
- Understanding `firebase.js` and the Firebase configuration.
- Creating an `AuthProvider` to manage authentication.
- Using `useAuth()` to access the signed-in user.
- Updating my existing `App.jsx` for Lab 5.
- Updating `Header.jsx` to show the user's name and a Log out button.
- Adding the Login and Register pages.
- Understanding how `ProtectedRoute` works.
- Checking whether my existing CSS needed changes.
- Updating my documentation after completing Lab 5.

### What I used or changed

- Connected CampusEats to my Firebase project.
- Added Firebase configuration using environment variables in `.env.local`.
- Used Firebase Authentication for email/password registration and login.
- Added Google sign-in and logout functionality.
- Created `AuthProvider.jsx` to manage the authentication state.
- Added `auth-context.js` and `useAuth.js` so components can access the current user.
- Used `onAuthStateChanged()` to listen for authentication changes.
- Added a loading state while Firebase checks whether a user is signed in.
- Added `LoginPage.jsx` and `RegisterPage.jsx`.
- Added error handling to show understandable authentication messages.
- Created `ProtectedRoute.jsx` to restrict access to the Cart and Orders pages.
- Updated `App.jsx` to wrap the application with `AuthProvider`.
- Kept `CartProvider` inside `AuthProvider` so the existing cart system continues to work.
- Updated `Header.jsx` to show a Log in link for guests.
- Added the signed-in user's name and a Log out button to the Header.
- Kept the existing vendor navigation and shopping cart badge.
- Updated the Daily Special feature for signed-in users.
- Reviewed `index.css` and confirmed the required Week 5 authentication styles were already included.
- Updated the project documentation to reflect the new authentication features.

### One thing AI got wrong

The first suggestions focused mainly on updating `App.jsx` and `Header.jsx`. However, changing only these two files would not be enough to make Firebase Authentication work.

I needed the other files, including `AuthProvider.jsx`, `useAuth.js`, `ProtectedRoute.jsx`, `LoginPage.jsx`, and `RegisterPage.jsx`, to complete the authentication flow.

I also initially thought I might need to add more CSS for the login and registration pages. After reviewing the stylesheet, I found that the lecturer had already provided the required styles.

This reminded me to check the existing project before adding or replacing code unnecessarily.

### What I learned

I learned that Firebase Authentication provides a way to manage real user accounts without building my own authentication server.

I also learned the difference between authentication and authorization.

Authentication checks who the user is. In my application, `ProtectedRoute` checks whether the user is signed in before allowing access to certain pages.

I learned how `onAuthStateChanged()` helps the application detect login and logout changes and restore authentication state after refreshing the browser.

I also understood that `AuthProvider` follows a similar pattern to `CartProvider`. Both use React Context to share information across components, but they manage different things.

Another important lesson was that protecting a page in React is not the same as securing a database. Firebase security rules will be needed when the application starts storing data in Firestore.

### How I checked AI suggestions

I compared the suggestions with the Week 5 lab sheet and the code I had already written in Weeks 1–4.

I reviewed the authentication flow, including registration, login, logout, navigation, and access to protected pages.

I also checked that the existing shopping cart, order history, and restaurant navigation were not accidentally removed while adding authentication.

The main lesson was to understand how the new Firebase components connect to the existing application rather than simply replacing files with AI-generated code.

---

## Overall Reflection on AI Usage

Across Weeks 1–5, I used ChatGPT mainly as a learning and debugging assistant.

It helped me understand React concepts, find mistakes, and organize my code. However, I also found that AI suggestions do not always match my existing project or the lecturer's requirements.

When this happened, I needed to check the actual files, compare the instructions, and make adjustments.

I learned that AI can help me understand a problem, but I still need to know what the code does and test whether it works in my application.

---

## Week 6

### Tool used

- ChatGPT (OpenAI)

### What I asked for

I asked for help with Lab 6, mainly about connecting Cloud Firestore to my existing CampusEats application. I wanted to understand how to move my restaurant menus and orders from local storage into a cloud database.

I also asked for help with:

- Setting up Cloud Firestore in my Firebase project.
- Creating a services folder to handle Firestore operations.
- Uploading restaurant and menu data using the `/seed` page.
- Replacing `fetch()` with `onSnapshot()` for real-time updates.
- Saving orders to Firestore instead of `localStorage`.
- Updating the Orders page to show live order statuses.
- Adding functions to change pickup times and cancel orders.
- Updating my Daily Special countdown to use a Firestore Timestamp.
- Fixing lint warnings and checking my existing code.

### What I used or changed

- Connected Cloud Firestore to my existing Firebase application.
- Created `vendors.js` and `orders.js` inside the services folder.
- Added a Seed page to upload my restaurant data to Firestore.
- Updated `useVendors.js` to listen for changes using `onSnapshot()`.
- Created `useVendor.js` to load restaurant details and menu items separately.
- Updated the Home and Vendor pages to read data from Firestore.
- Changed the order system so completed orders are saved in Firestore while the cart stays in `localStorage`.
- Added `useMyOrders.js` to load orders belonging to the signed-in user.
- Created an order status tracker with Received, Preparing, Ready, and Collected stages.
- Added functions to update pickup times and cancel orders.
- Updated my Daily Special feature to use the `special` and `specialEndsAt` fields.
- Updated the seeding function to preserve the Daily Special Timestamp.
- Used `npm run lint` and `npm run build` to check my code.

### One thing AI got wrong

One problem I faced was when the Home page showed "No restaurants are available at the moment." At first, I was focusing on the React code, but the real problem was that my Firestore database was still empty.

I checked Firebase Console and found that the vendors had not been uploaded yet. I then needed to use the `/seed` page to upload the data from `vendors.json`.

I also received a React lint warning because the suggested `useVendors.js` code called `setLoading()` and `setError()` directly inside `useEffect()`. I fixed this by moving those calls into the retry function.

These problems reminded me that AI-generated code can still have issues, even when the overall approach is correct.

### What I learned

I learned how Cloud Firestore stores information using collections and documents. I also learned that a restaurant's menu can be stored as a subcollection instead of keeping everything in one JSON file.

Another important thing I learned was how `onSnapshot()` works. Unlike `fetch()`, which loads data once, `onSnapshot()` listens for changes and updates the application automatically.

I also understood why it is better to keep Firestore functions in separate service files instead of putting all the database code inside React components.

For my Daily Special feature, I learned how to use a Firestore Timestamp to control the countdown instead of using a fixed time in the code.

Overall, Week 6 helped me understand how a React application can work with a real cloud database.

### How I checked AI suggestions

I compared the suggested code with my Week 6 lab sheet and the files I had already created in previous weeks.

I tried to keep my existing cart, authentication, restaurant pages, and Daily Special working while adding Firestore.

I also checked the Firebase Console when my restaurant data did not appear and used the terminal to find lint and build problems.

This lab taught me that getting the code to compile is not enough. I also need to check the actual data in Firebase and test how the application behaves in the browser.

---

## Week 7

### Tool used

- ChatGPT (OpenAI)

### What I asked for

I asked for step-by-step guidance to complete Lab 7, which focuses on user roles, vendor management, security rules, and Cloud Storage.

I also asked for help with:

- Creating user profiles in Firestore with student, vendor, and admin roles.
- Updating AuthProvider to retrieve user profiles and roles.
- Creating RoleRoute to protect role-specific pages.
- Updating the Header to display navigation links based on user roles.
- Creating the vendor application and admin approval pages.
- Building a vendor dashboard for managing orders and menu items.
- Updating the order system to include vendorOwnerUid.
- Completing TODO 4, TODO 5, and TODO 6 in firestore.rules.
- Testing security rules using the Firebase Rules Playground.
- Allowing vendors to manage my Daily Special countdown from the dashboard.
- Fixing Firebase Authentication and Firestore problems.
- Preparing the required M2 screenshots.
- Committing and pushing my changes to GitHub.

### What I used or changed

- Created users.js to manage Firestore user profiles.
- Updated AuthProvider.jsx to retrieve the current user's profile and role.
- Created RoleRoute.jsx to protect the admin and vendor dashboard pages.
- Created useSubscription.js to reuse Firestore subscription logic.
- Updated Header.jsx to display navigation links based on user roles.
- Updated vendors.js to retrieve only approved restaurants.
- Created BecomeVendorPage.jsx for vendor applications.
- Created AdminPage.jsx to approve vendor applications.
- Used writeBatch() to approve a restaurant and update its owner's role together.
- Assigned Jackal's Corner to my vendor account.
- Updated orders.js to save vendorOwnerUid in new orders.
- Updated VendorPage.jsx and HomePage.jsx to include vendor ownership information in cart items.
- Created VendorOrders.jsx to display incoming orders and update their statuses.
- Created MenuManager.jsx to add, delete, and change the availability of menu items.
- Created DashboardPage.jsx to combine vendor management functions.
- Added an open and close control for the restaurant.
- Updated App.jsx with role-protected routes.
- Added responsive dashboard styles to index.css.
- Used an optional photo URL instead of paid Firebase Cloud Storage.
- Created firestore.rules and completed the required security rules.
- Published the security rules in Firebase Console.
- Tested allowed and denied requests using the Rules Playground.
- Created SpecialManager.jsx to allow vendors to manage the Daily Special.
- Added setDailySpecial() and clearDailySpecial() to vendors.js.
- Used Firestore Timestamp to save the Daily Special deadline.
- Used writeBatch() to assign a new special and remove the previous special together.
- Added validation to prevent selecting unavailable items or past deadlines.
- Captured the required screenshots and saved them in docs/m2/.
- Used Git to commit the changes in separate stages.

### One thing AI got wrong

One issue was that the initial guidance assumed that re-seeding the restaurants would successfully add the approved and ownerUid fields to the existing Firestore documents.

However, when I checked Firebase Console, these fields were still missing. This caused the Home page to display no available restaurants because the updated query only retrieved approved vendors.

I fixed this by checking the actual Firestore documents and adding the required fields manually.

Another issue occurred when the vendor dashboard displayed "No shop assigned" even though the account had the vendor role. I needed to check that the ownerUid in Jackal's Corner matched the vendor account's Firebase Authentication UID.

I also encountered problems with the Rules Playground when testing order access. Some requests returned a null value error instead of a normal denied result. I needed to check the exact collection name, document ID, and Firebase UID before running the simulation again.

These problems showed me that AI suggestions can be technically reasonable but still fail if they do not match the actual data stored in Firebase.

### What I learned

I learned how role-based authorization works in a React and Firebase application.

Firebase Authentication identifies the signed-in user, while the role stored in Firestore helps determine what the user is allowed to do.

I learned how to use RoleRoute to restrict access to pages such as the vendor dashboard and admin page.

I also learned how an administrator can approve a vendor application and update the applicant's role using a Firestore batch operation.

Another important lesson was understanding how vendorOwnerUid connects student orders to the correct vendor account. This allows vendors to receive orders belonging to their restaurant without retrieving every order in the database.

I learned how to use onSnapshot() to update the student and vendor interfaces in real time. When a vendor changes an order status, the student's order tracker can update automatically.

The most important lesson from Week 7 was understanding that hiding buttons or protecting routes in React does not provide complete database security.

Firestore Security Rules are responsible for checking whether a request is authorized before allowing access to the database.

I also learned how to use request.auth.uid, resource.data, request.resource.data, and affectedKeys() to control who can access documents and which fields they can modify.

For my personal feature, I learned how to allow vendors to configure the Daily Special directly from the dashboard instead of manually editing Firestore.

I also learned how to protect the specialEndsAt field using the existing menu ownership rule.

### How I checked AI suggestions

I compared the suggested implementation with my Week 7 lab sheet and the existing CampusEats source code.

Instead of replacing the entire application at once, I worked on one file at a time to reduce the risk of breaking existing features.

I used separate browser windows to test the student and vendor accounts at the same time.

I tested vendor applications, admin approval, incoming orders, order status updates, menu management, and the Daily Special countdown.

I checked the actual documents in Firebase Console to verify ownership fields, user roles, order statuses, and Daily Special timestamps.

I also used the Rules Playground to check that a student could read their own order but could not:

- Update a restaurant's menu item.
- Change their own role to admin.
- Read another student's order.
- Cancel an order that was already Preparing.
- Change the specialEndsAt field.

I saved screenshots of the security tests as evidence for my M2 report.

I used npm run lint and npm run build to check for code problems during development.

I also used Git to save my work in separate commits for user roles, vendor applications, the vendor dashboard, security rules, and my Daily Special feature.

Overall, Week 7 taught me that AI can help me write and understand code, but I still need to verify the implementation, understand the security rules, and test the actual behaviour of the application.

---

## Week 8

### Tool used

- ChatGPT (OpenAI)

### What I asked for

I asked for step-by-step guidance to complete Lab 8, which focuses on React performance optimization, automated testing, Firebase Hosting, and final Milestone 2 preparation.

I also asked for help with:

- Understanding React DevTools Profiler.
- Identifying unnecessary component re-renders.
- Using React.memo, useCallback, and useMemo.
- Implementing lazy loading using React.lazy() and Suspense.
- Installing and configuring Vitest and React Testing Library.
- Understanding npm security audit warnings.
- Extracting checkout validation into a pure function.
- Writing unit tests for checkout validation.
- Writing component tests for MenuItemCard.
- Testing authentication-based route protection.
- Configuring Firebase Hosting.
- Deploying Firestore Security Rules together with the application.
- Testing the deployed application.
- Extracting Daily Special countdown logic into a pure function.
- Writing deterministic countdown tests using Vitest fake timers.
- Preparing the required M2 screenshots.
- Updating README.md and REFLECTION.md.
- Organizing Git commits and preparing the final milestone checkpoint.

### What I used or changed

#### Performance optimization

- Used React DevTools Profiler to observe component rendering before optimization.
- Wrapped MenuItemCard with React.memo.
- Used useCallback to stabilize cart action functions.
- Used useMemo to optimize the Cart Context value.
- Updated MenuList to pass stable callback references to menu components.
- Implemented lazy loading for DashboardPage, AdminPage, and SeedPage.
- Used Suspense to display a loading state while lazy-loaded pages are being loaded.
- Restricted the Seed page to development builds.
- Captured before-and-after React Profiler screenshots.

The observed cart-update commit duration decreased from approximately 5 ms to 2 ms after optimization.

This represents a reduction of approximately 60% for the two observed commits, rather than a comprehensive performance benchmark.

#### Automated testing

- Installed Vitest, jsdom, and React Testing Library.
- Configured the testing environment in vite.config.js.
- Created setupTests.js to configure test assertions and cleanup.
- Added test and test:run scripts to package.json.
- Extracted checkout validation into validation.js.
- Updated CheckoutForm.jsx to use the reusable validation function.
- Created validation.test.js with three tests.
- Created MenuItemCard.test.jsx with three tests.
- Created ProtectedRoute.test.jsx with two tests.
- Ran the initial automated test suite and confirmed that all eight tests passed.

#### Firebase Hosting

- Checked my Firebase CLI installation.
- Authenticated with Firebase.
- Identified my existing Firebase project.
- Initialized Firebase Hosting.
- Configured dist as the Hosting public directory.
- Enabled single-page application routing.
- Configured firebase.json to deploy Firestore Security Rules.
- Configured the default Firebase project using .firebaserc.
- Added the deploy script to package.json.
- Built and deployed CampusEats to Firebase Hosting.
- Successfully published the Firestore Security Rules.
- Reviewed the live application using the deployment testing checklist.
- Captured the live website and Firebase Hosting Console screenshots.
- Updated README.md with the live application URL.

My Firebase project ID is:

```text
campuseats-2417185-bc510
```

My live application URL is:

```text
https://campuseats-2417185-bc510.web.app
```

The deployment command is:

```powershell
npm run deploy
```

#### Personal feature unit testing

My assigned feature is Daily Special with Countdown because my matric number ends with 5.

I extracted the countdown calculation and formatting logic from DailySpecial.jsx into a new file called features.js.

The reusable function is called:

```javascript
getDailySpecialCountdown(endMilliseconds, now)
```

The function returns the remaining seconds, formatted countdown, and expiration state.

I updated DailySpecial.jsx to use this function without removing its existing authentication checks, personalized greeting, Firestore Timestamp integration, or timer.

I created features.test.js and used vi.useFakeTimers() and vi.setSystemTime() to provide a controlled current time.

I implemented three tests:

- A countdown with 2 hours and 5 minutes remaining.
- A countdown with 45 seconds remaining.
- A countdown that has already expired.

All three Daily Special tests passed.

Together with the eight earlier tests, the Week 8 test suite contains eleven automated tests across four test files.

### What I did not use or changed from AI suggestions

I did not apply npm audit fix --force because it proposed a major Firebase dependency change that could affect compatibility with my existing application.

Instead, I used the normal npm audit fix command and checked the application using lint and production build commands.

Some dependency security warnings remained unresolved. I did not treat the application as completely secure simply because the build succeeded.

I also kept my existing Firestore database and Firebase project instead of creating a new project or reseeding the restaurant data.

For the Daily Special feature, I kept the existing countdown behaviour and extracted only the calculation and formatting logic. This reduced the risk of breaking features that had already been implemented in previous labs.

### One thing AI got wrong

One mistake occurred when AI instructed me to stage the live website screenshot using the following command:

```powershell
git add docs/m2/fig-1-2-live-url.png
```

Git returned an error because the screenshot had actually been saved as fig-1-2-live-url.jpg.

I checked the actual filenames using PowerShell and identified the incorrect file extension. I then followed the corrected instructions to use the required PNG format.

Another mistake occurred when I was trying to ignore the temporary .firebase/ directory generated during deployment.

AI initially interpreted the git check-ignore output as confirmation that the directory was correctly ignored. However, when I checked Git again, the directory still appeared as untracked.

The suggested cleanup commit could not be created because there were no staged changes.

AI then corrected its guidance by suggesting that I append an explicit root-level ignore rule to .gitignore:

```gitignore
/.firebase/
```

This experience reminded me that AI should not assume a command has worked without checking the actual terminal output.

I also learned that a successful Firebase deployment does not automatically prove that authentication, ordering, security permissions, or every other feature works correctly.

### What I learned

I learned that React components can re-render even when their displayed information has not changed.

React.memo can help reduce unnecessary component re-renders when component props remain unchanged.

I also learned how useCallback maintains stable function references and how useMemo can reuse calculated values or objects when their dependencies have not changed.

Another important lesson was understanding how lazy loading separates parts of an application into smaller JavaScript chunks that can be loaded when needed.

For automated testing, I learned the difference between testing a pure JavaScript function and testing a React component.

Pure functions are easier to test because their outputs depend on their inputs rather than external application state.

React Testing Library allows me to test components using interactions and elements that represent how users interact with the application.

I also learned that fake timers make time-dependent functions easier to test because I can control the current time instead of waiting for a real countdown to finish.

For Firebase Hosting, I learned how to build a React application and publish the generated production files online.

I understood why single-page applications need rewrite rules to support direct navigation and browser refreshes.

I also learned how Firebase CLI can deploy the application and Firestore Security Rules together using firebase.json.

Overall, Week 8 helped me understand that software development involves more than implementing features. Performance, automated testing, security, deployment, documentation, and maintenance are also important parts of building a complete application.

### How I checked AI suggestions

I compared the suggested code with the Week 8 lab instructions and my existing CampusEats implementation.

I worked on one file at a time so that I could understand the changes and reduce the risk of breaking previous functionality.

I used React DevTools Profiler to compare component rendering behaviour before and after optimization.

I used the following commands to check my implementation:

```powershell
npm run test:run
npm run lint
npm run build
```

I used the automated test results to verify checkout validation, menu item interactions, protected routes, and Daily Special countdown calculations.

I checked the Firebase deployment output to confirm that:

- The React production build succeeded.
- Firestore Security Rules compiled successfully.
- Firestore Security Rules were published.
- Firebase Hosting uploaded the production files.
- Firebase Hosting released the application successfully.

For manual deployment verification, I used a checklist covering:

- Email and password authentication.
- Google sign-in.
- Restaurant and menu loading.
- Shopping cart functionality.
- Student order placement.
- Vendor dashboard functionality.
- Real-time order status updates.
- Daily Special countdown behaviour.
- Direct URL navigation.
- Browser refresh behaviour.
- Mobile browser functionality.
- Development-only route restrictions.

I also checked the screenshot filenames and Git status before committing my work.

These verification steps helped me understand why AI-generated suggestions need to be checked against actual application behaviour and terminal results.

---

## Overall Reflection on AI Usage (Weeks 1–8)

Throughout these eight weeks, I used ChatGPT as a learning assistant, coding assistant, and debugging tool while developing CampusEats.

AI helped me understand React concepts, organize application components, connect Firebase services, implement security rules, improve application performance, write automated tests, and deploy the application.

However, I also encountered several situations where AI suggestions did not fully match my existing project, Firebase data, filenames, or development environment.

Some suggestions needed to be corrected after checking the actual source code, Firebase Console, Git status, and terminal output.

I learned that AI-generated code is not automatically correct simply because it looks complete or provides a detailed explanation.

A successful build is also not enough to prove that an application is secure or that all its features work correctly.

I still need to understand the code, compare it with the lecturer's requirements, test its behaviour, and take responsibility for the final implementation.

Working through the project one file at a time helped me understand how the application developed and how different features depend on each other.

The most valuable use of AI was not only generating code but also explaining why particular solutions were needed and helping me identify mistakes during development.

In future projects, I want to improve my ability to write code independently, identify problems before asking AI for help, and evaluate AI suggestions more critically.

Overall, CampusEats helped me understand how AI can support software development while still requiring human understanding, verification, decision-making, and responsibility.