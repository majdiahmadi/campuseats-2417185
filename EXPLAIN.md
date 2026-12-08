# CampusEats - React Milestone Explanation

**Student ID:** 2417185
**Course:** BICS 3301 - Cross-Platform Software Development
**My restaurant:** Jackal's Corner
**Built with:** React and Vite

## 1. About my project

CampusEats is a simple food ordering app that I built during React Labs 1-4. Users can choose a restaurant, look at its menu, add items to a cart, and place a sample order. They can also view their previous orders.

My restaurant is **Jackal's Corner** in Nilai, Negeri Sembilan. It has 10 menu items in five categories.

## 2. How I organized the app

In Week 4, I split the app into pages, reusable components, hooks, and Context. Before this, most of the app logic was inside `App.jsx`.

```text
BrowserRouter
`-- CartProvider
    `-- Routes
        `-- Layout
            |-- Header
            |-- Outlet
            |   |-- HomePage
            |   |-- VendorPage
            |   |-- CartPage
            |   |-- OrdersPage
            |   `-- NotFoundPage
            `-- Footer
```

Here is what each part does:

- **Pages:** Show the different parts of the app, such as Home, Cart, and Orders.
- **Components:** Reusable parts like `VendorCard`, `MenuItemCard`, `CartItem`, `CheckoutForm`, and `DailySpecial`.
- **Hooks:** Hold logic that can be reused, such as loading vendors or saving data.
- **Context:** Keeps the cart and orders in one shared place.

This makes the project easier for me to read and update.

## 3. How the shopping cart works

I use `CartProvider.jsx` to keep the cart and order information. Other components can get this data through the `useCart()` hook.

For example, when I add a food item:

1. I open a restaurant menu and click **Add to Cart**.
2. `MenuItemCard` calls the function passed to it by `MenuList`.
3. `MenuList` uses `useCart()` to get `addToCart()`.
4. `CartProvider` updates the cart.
5. The number in the Header changes, and the Cart page shows the new item.

Before Week 4, I passed more cart functions through props from `App.jsx`. Using Context means I no longer need to pass the same functions through several components.

## 4. Pages and navigation

I use React Router so the app can show different pages without doing a full page reload each time.

| Route | Page |
| --- | --- |
| `/` | Home page with restaurants and Daily Special |
| `/vendor/:id` | Menu for a restaurant |
| `/cart` | Cart and checkout |
| `/orders` | Order history |
| `*` | Not-found page |

The Header uses `NavLink`. Restaurant cards and the Daily Special use `Link`. After a successful checkout, `useNavigate()` sends the user to the Orders page.

`Layout.jsx` keeps the same Header and Footer on every page.

## 5. Saving the cart and orders

I created `useLocalStorage()` to save data in the browser. The app uses:

- `campuseats-cart` for cart items.
- `campuseats-orders` for placed orders.

I tested this by adding items, refreshing the page, and checking that they were still there. I also refreshed the Orders page after placing an order.

The data is only saved in that browser. It is not stored in an online database.

## 6. My personal feature: Daily Special countdown

My matric number ends with **5**, so my assigned feature is a Daily Special countdown.

I chose **Jackal's Signature Chicken Chop** from Jackal's Corner. The countdown ends at **10:00 PM (22:00)** based on the user's device time.

I used `useState()` to store the remaining time and `useEffect()` to update it every second. I also used `clearInterval()` so the timer stops when the component is removed.

This is part of the code in `DailySpecial.jsx`:

```jsx
const [remaining, setRemaining] = useState(
  () => getRemainingSeconds(endTime)
)

useEffect(() => {
  function updateCountdown() {
    setRemaining(getRemainingSeconds(endTime))
  }

  updateCountdown()
  const intervalId = setInterval(updateCountdown, 1000)

  return () => clearInterval(intervalId)
}, [endTime])
```

The remaining time appears as `HH:MM:SS`. After the time reaches zero, the app shows **"Today's special has ended."** instead of a negative countdown.

For Week 4, I also added the Daily Special to the Home page with a link to Jackal's Corner menu. The featured item is fixed for now; it does not change automatically each day.

## 7. Checkout and order history

On the Cart page, users can change quantities, remove food, and fill in the checkout form. The form checks the name, mahallah, and pickup time before accepting the order.

When a valid order is placed, the app saves it to the order history, clears the cart, and opens `/orders`. The new order starts with the status **Received**.

## 8. What I tested

| Test | Result |
| --- | --- |
| Open a restaurant from the Home page | Passed |
| Add the same item more than once | Passed |
| Change item quantities and totals | Passed |
| Refresh the Cart page | Cart stayed saved |
| Submit an empty or invalid checkout form | Form blocked the order |
| Place a valid order | Opened the Orders page |
| Refresh the Orders page | Order stayed saved |
| Open an unknown URL | Not-found page appeared |
| Open the Daily Special link | Opened Jackal's Corner |
| Check the countdown | Timer or expired message displayed |

I also ran:

```bash
npm run lint
npm run build
```

The last lint check showed **0 warnings and 0 errors**, and the build passed.

## 9. Problems I faced

The biggest change was moving from one main `App.jsx` file to separate pages and shared cart state. I needed to make sure that the cart, checkout, and Daily Special still worked after the changes.

At first, the Daily Special could have been left behind during the move. I made sure it was included on the Home page. I also removed a duplicate **Today's Special** heading and deleted an old `CartPage.jsx` that was no longer needed.

I checked the app in the browser after making these changes instead of relying only on the build result.

## 10. What the app cannot do yet

CampusEats is still a class project. It uses a local JSON file for restaurant data and browser storage for orders. There is no real payment, online database, or restaurant system connected to it.

## 11. AI help

I used ChatGPT to help me understand React, check errors, and work through the Week 4 changes. It also helped me organize my documentation. I checked the suggestions against my existing code and tested the app after making changes.

I wrote down the details in [AI_USAGE.md](AI_USAGE.md).

## 12. What I learned

These labs helped me understand how React components, hooks, routing, and shared state work together. I also learned that when I reorganize an app, I need to test older features again to make sure nothing has stopped working.

---

# Week 5 - Firebase Authentication

## 13. Why I added Firebase Authentication

Before Week 5, CampusEats did not have real user accounts.

Anyone could open the Cart and Orders pages because the application did not check whether someone was logged in.

In Week 5, I connected the application to Firebase Authentication.

Firebase manages user accounts and provides functions for registration, login, and logout.

This means I do not need to create my own authentication server.

## 14. How I connected Firebase

I created a Firebase project and registered CampusEats as a web application.

I installed the Firebase package:

```bash
npm install firebase
```

I created `.env.local` in the project root to store the Firebase configuration values.

The configuration includes values such as:

```env
VITE_FIREBASE_API_KEY=YOUR_API_KEY
VITE_FIREBASE_AUTH_DOMAIN=YOUR_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET=YOUR_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID=YOUR_SENDER_ID
VITE_FIREBASE_APP_ID=YOUR_APP_ID
```

I used these values in `src/firebase.js` to initialize Firebase and get the authentication service.

The `.env.local` file is ignored by Git.

The Firebase web configuration identifies the project. It is not a secret password, and protecting application data requires Firebase security rules.

## 15. How AuthProvider works

I created `AuthProvider.jsx` to manage the current user's authentication information.

It uses React Context, similar to the CartProvider I created in Week 4.

The difference is:

- `CartProvider` manages cart items and order history.
- `AuthProvider` manages the signed-in user and authentication functions.

The main values shared by `AuthProvider` are:

- `user`: Information about the currently signed-in user.
- `loading`: Whether Firebase is still checking the authentication state.
- `register()`: Creates an account.
- `login()`: Signs in with email and password.
- `loginWithGoogle()`: Signs in using a Google account.
- `logout()`: Signs out the current user.

Other components use `useAuth()` to access these values.

For example:

```jsx
const { user, logout } = useAuth()
```

This lets the Header display the user's name without passing authentication information through every component.

## 16. How onAuthStateChanged works

Firebase Authentication has a function called `onAuthStateChanged()`.

This function listens for changes to the current user's authentication status.

For example:

1. The application opens.
2. Firebase checks whether a user is already signed in.
3. `onAuthStateChanged()` receives the current user or `null`.
4. `AuthProvider` updates the user state.
5. Components that use `useAuth()` receive the updated information.

The listener also runs when a user logs in or logs out.

I use a loading state so the application does not redirect users before Firebase finishes checking their authentication status.

I also return the unsubscribe function from `useEffect()` so the listener can be cleaned up when needed.

## 17. Registration and login

I added two new pages:

- `LoginPage.jsx`
- `RegisterPage.jsx`

The registration page allows a user to enter their name, email, and password.

Firebase creates the account using `createUserWithEmailAndPassword()`.

I use `updateProfile()` to save the user's display name.

For login, the application uses `signInWithEmailAndPassword()`.

I also added Google sign-in using `signInWithPopup()` and `GoogleAuthProvider`.

I learned that authentication operations are asynchronous, so I need to use `async`, `await`, and `try/catch` to handle them correctly.

If something goes wrong, the application shows an understandable message instead of only displaying a Firebase error code.

## 18. How ProtectedRoute works

I created `ProtectedRoute.jsx` to control access to the Cart and Orders pages.

The component checks the authentication state using `useAuth()`.

It follows three conditions:

1. If Firebase is still loading, show a loading message.
2. If no user is signed in, redirect to `/login`.
3. If a user is signed in, display the protected page using `<Outlet />`.

For example, the route structure in `App.jsx` includes:

```jsx
<Route element={<ProtectedRoute />}>
  <Route path="cart" element={<CartPage />} />
  <Route path="orders" element={<OrdersPage />} />
</Route>
```

This means both pages require the user to be signed in.

When a guest tries to open `/cart`, the app sends them to the Login page.

The Login page can remember where the guest wanted to go and return them there after a successful login.

This is a client-side route guard. It controls what the React application displays, but actual database security must be enforced using security rules.

## 19. How I updated the Header

Before Week 5, the Header showed:

- Vendors
- My Orders
- Cart

In Week 5, I added authentication information.

When no user is signed in, the Header shows **Log in**.

When a user is signed in, the Header displays their name and a **Log out** button.

I use:

```jsx
const { user, logout } = useAuth()
```

I also use `useNavigate()` so the application can return to the Home page after logout.

The existing cart badge still uses `useCart()`.

This means the Header now uses two different contexts:

- `useCart()` for shopping cart information.
- `useAuth()` for authentication information.

## 20. How Week 5 changed my Daily Special

My personal feature is the Daily Special countdown.

For Week 5, I connected the feature to the signed-in user's information.

Guests see a message asking them to log in to view today's special.

Signed-in users can see a personalized message such as:

**Today's special for Majdi**

The countdown still uses the timer logic from Week 3.

This helped me understand how authentication can change what a component displays without replacing the component's existing functionality.

## 21. Week 5 testing checklist

The main authentication checks are:

| Test | Expected result |
| --- | --- |
| Open the Home page without login | Restaurants are visible |
| Open a restaurant menu without login | Menu is visible |
| Open `/register` | Registration form appears |
| Register using valid details | Firebase creates an account |
| Log in with email and password | User is signed in |
| Log in with Google | Google authentication completes |
| Enter incorrect login details | Friendly error message appears |
| Open `/cart` as a guest | Redirects to `/login` |
| Open `/orders` as a guest | Redirects to `/login` |
| Log in after opening a protected page | Returns to the requested page |
| Refresh while signed in | Authentication state is restored |
| Click Log out | User is signed out |
| View Header while logged in | User's name and Log out appear |
| View Daily Special as a guest | Login prompt appears |
| View Daily Special while signed in | Personalized special appears |

These are the important scenarios I need to check whenever I make changes to authentication.

## 22. Problems and challenges in Week 5

One of the main challenges was understanding how Firebase Authentication fits into my existing React application.

In Week 4, I had already created `CartProvider`, so I needed to understand why another provider was required.

I learned that the two providers manage different types of information and can be used together.

I also needed to update `App.jsx` without losing the existing routes.

The Header needed changes because it now had to display both the shopping cart count and the signed-in user's information.

Another thing I checked was the CSS. The lecturer's starter stylesheet already included styles for authentication forms, buttons, and the user name, so I did not need to rewrite it.

The biggest lesson was to connect the new features carefully while keeping the old features working.

## 23. What I learned from Week 5

Week 5 helped me understand how a React application can connect to a real authentication service.

I learned how Firebase manages accounts, how React Context shares authentication information, and how React Router can restrict access to pages.

I also learned that the signed-in user is not the same thing as the shopping cart state.

The application now has separate responsibilities for authentication, navigation, and cart management.

This makes the application easier to extend when I start using Cloud Firestore in the next labs.

---

## Conclusion

By the end of Week 5, CampusEats had developed from a basic React interface into a multi-page food ordering application with user authentication.

The application now includes reusable components, shared cart state, browser persistence, checkout validation, routing, and Firebase Authentication.

I still need to develop the later backend features, especially storing restaurant and order information in Firestore and applying database security rules.

The most important thing I learned is that building an application is not only about adding new features. I also need to understand how the different parts work together and make sure older features continue working after every change.

---
 
# Week 6 - Cloud Firestore: CRUD and Real-Time Data

## 24. Why I added Cloud Firestore

Before Week 6, CampusEats loaded restaurant information from `public/api/vendors.json`. The cart and previous orders were saved in the browser using `localStorage`.

This worked for the earlier labs, but the data was not shared between browsers. If I changed a menu price in the JSON file, another user would not automatically see the new price.

In Week 6, I started using Cloud Firestore to store restaurant menus and placed orders online. I kept Firebase Authentication from Week 5 and used it to identify which student placed each order.

The shopping cart still uses `localStorage`. Only the restaurant data and completed orders have moved to Firestore.

## 25. How I connected Firestore

I used the same Firebase project that I created for Week 5. I created a Cloud Firestore database and added `getFirestore()` to `src/firebase.js`.

```javascript
import { getFirestore } from 'firebase/firestore'

export const db = getFirestore(app)
```

The `db` variable is the connection that my service files use when reading and writing database documents.

I learned that Firebase Authentication and Firestore are different services. Authentication manages user accounts, while Firestore stores application data such as vendors, menu items, and orders.

## 26. How I organized the Firestore data

Firestore stores information in collections and documents. For CampusEats, I used this structure:

```text
vendors
  └── 2417185-jackals-corner
      ├── name
      ├── location
      ├── openHours
      └── menu
          ├── 2417185-jc-1
          ├── 2417185-jc-2
          └── ...

orders
  ├── order-document-1
  └── order-document-2
```

Each restaurant has its own document in `vendors`, and its menu items are stored in a `menu` subcollection. I use a top-level `orders` collection so I can load a student's orders even if they ordered from different restaurants.

My own restaurant is Jackal's Corner. I also kept the three restaurants shared by classmates: Sarap Pagi, Mahasiswa Vendor, and Chef Haddif Expert. Together, the seed file contains four restaurants and 31 menu items.

## 27. Why I created a services folder

Instead of putting Firestore code directly into the page components, I created a `src/services` folder.

- `vendors.js` handles vendor and menu subscriptions and uploading the sample data.
- `orders.js` handles placing orders, reading a student's orders, changing pickup times, and cancelling orders.

For example, a page can call `subscribeToVendors()` without needing to write the full Firestore query itself.

This makes the pages easier for me to read. If I need to change how the database works, I can usually start with the service file instead of editing several components.

## 28. How I uploaded the restaurant data

My original restaurant information was still in `public/api/vendors.json`. I added a development-only `/seed` page to copy that data into Firestore.

The page calls `seedDemoData()`, which uses `writeBatch()` to save the vendor documents and their menu items.

```javascript
const batch = writeBatch(db)

batch.set(doc(db, 'vendors', id), vendor)

await batch.commit()
```

A batch lets Firestore apply the writes together instead of saving only part of the data if a write fails.

One problem I ran into was that the Home page showed **"No restaurants are available at the moment."** When I looked at Firebase Console, the Firestore database was empty. I learned that connecting the app to Firestore does not upload my JSON data automatically. I needed to use the `/seed` page first.

I also updated the seeding logic to preserve an existing `specialEndsAt` Timestamp when uploading the menu data again.

## 29. How live vendor and menu updates work

In the previous labs, `useVendors()` used `fetch()` to read the JSON file once. In Week 6, I changed it to use Firestore's `onSnapshot()` through `subscribeToVendors()`.

```javascript
const unsubscribe = subscribeToVendors(
  (data) => {
    setVendors(data)
    setLoading(false)
  },
  (err) => {
    setError(err.message)
    setLoading(false)
  }
)

return unsubscribe
```

`onSnapshot()` keeps listening while the page is open. When a vendor or menu document changes in Firestore, the listener sends updated data to React.

I also created `useVendor()` to listen to one restaurant document and its menu subcollection. Since these are two listeners, the hook cleans up both when the component is removed or the vendor ID changes.

I learned that cleanup is important because I do not want old listeners to keep running after I leave a page.

## 30. How placing an order works in Week 6

I changed the checkout flow so completed orders are saved to Firestore instead of `localStorage`.

The steps are:

1. I add food to the cart and open the Cart page.
2. `CheckoutForm` checks the name, mahallah, and pickup time.
3. `CartPage.jsx` calls `placeOrders()` in `services/orders.js`.
4. The function groups cart items by `vendorId` and creates one order document for each vendor.
5. A Firestore batch saves the orders with their details and a `serverTimestamp()`.
6. After the save succeeds, the app clears the cart and opens `/orders`.

The important part is:

```javascript
await placeOrders(user, cart, details)
clearCart()
navigate('/orders')
```

I use `await` because I should not clear the cart before Firestore confirms that the order was saved. If the write fails, the app can show an error and keep the items in the cart.

Each order also copies the vendor name, item names, prices, quantities, and total. This is useful because menu prices may change later, but the old order should still show what was recorded when the student placed it.

## 31. How the Orders page updates live

I created `useMyOrders()` to load the signed-in student's orders. It calls `subscribeToMyOrders()` with the student's Firebase UID.

```javascript
const q = query(
  collection(db, 'orders'),
  where('studentUid', '==', uid)
)
```

This filters the query to orders with the matching `studentUid`. The listener uses `onSnapshot()`, so the Orders page receives new data when an order is added or changed.

I also added `OrderStatus.jsx` to show the four stages:

```text
Received → Preparing → Ready → Collected
```

For example, if the `status` field changes from `Received` to `Preparing` in Firebase Console, the status tracker can update without refreshing the browser.

I learned that I do not need to change the displayed orders manually after every database write. The Firestore listener updates the hook's state for me.

## 32. How changing and cancelling orders works

For B5, I added two functions in `services/orders.js`:

```javascript
export function changePickupTime(orderId, pickupTime) {
  return updateDoc(doc(db, 'orders', orderId), { pickupTime })
}

export function cancelOrder(orderId) {
  return deleteDoc(doc(db, 'orders', orderId))
}
```

`updateDoc()` changes the pickup time without replacing the whole order. `deleteDoc()` removes the order document.

I created `OrderActions.jsx` to show **Save time** and **Cancel order**. The Orders page shows these controls only when the order status is `Received`, because students should not change an order after the shop starts preparing it.

I also learned that hiding buttons is not the same as protecting the database. The React app checks what to display, but proper Firestore Security Rules are still needed to stop unauthorized changes. These rules are covered in Week 7.

## 33. How I updated my Daily Special feature

My matric number ends with **5**, so I continued working on the Daily Special countdown for Jackal's Corner.

In the earlier labs, the countdown used a fixed end time of `22:00` in the React code. For Week 6, I changed the design so the deadline comes from Firestore.

The featured menu document uses two fields:

- `special`: a Boolean that marks the menu item as the Daily Special.
- `specialEndsAt`: a Firestore Timestamp containing the deadline.

In `HomePage.jsx`, I find the special item with:

```javascript
const specialItem = specialMenu.find(
  (item) => item.special === true
)
```

In `DailySpecial.jsx`, I read the deadline using:

```javascript
const endMilliseconds = item.specialEndsAt?.toMillis?.()
```

The component compares that deadline with the current time and updates the countdown every second. Since the menu is loaded using `onSnapshot()`, changing `specialEndsAt` in Firestore can change the countdown without refreshing the page.

I also kept my Week 5 authentication feature. Guests see a login prompt, while signed-in users can see a personalized Daily Special.

## 34. What I checked and problems I faced

I used `npm run lint` and `npm run build` while updating the project. One build completed successfully but showed a warning about a JavaScript bundle larger than 500 kB. I learned that this was a performance warning, not a build failure.

I also received a lint warning in `useVendors.js` because I called `setLoading()` and `setError()` directly inside `useEffect()`. I moved those reset calls into the retry function and kept the Firestore listener inside the effect.

Another problem was the empty Firestore database. My React app was running and I could log in, but no restaurants appeared because I had not uploaded the vendor data yet.

The main Week 6 tests I need to check in the browser are:

| Test | Expected result |
| --- | --- |
| Open Home page | Vendors load from Firestore |
| Open Jackal's Corner | Menu items appear from its subcollection |
| Change a menu price in Firebase Console | Price updates without refreshing |
| Place an order | Order is saved in Firestore and cart clears |
| Change an order status | Status tracker updates live |
| Change pickup time while Received | Updated time appears in Firestore |
| Cancel an order while Received | Order disappears from the page |
| Change `specialEndsAt` | Daily Special countdown updates live |

These are expected results to verify, not a claim that every browser test has already passed.

## 35. What I learned from Week 6

Week 6 helped me understand the difference between saving data in the browser and saving it in a cloud database.

I learned how Firestore collections, documents, subcollections, and batches work. I also learned why `onSnapshot()` is useful when the app needs to show live data.

The biggest change for me was separating database operations from React components. I now have service files to communicate with Firestore, hooks to manage live data, and pages to display it.

I also learned that a successful build does not mean the database is ready. I still need to check Firebase Console and test the application in the browser.

Week 6 made CampusEats feel more like a real food ordering application, although it is still a class project without payment processing or proper production security rules.

# Week 7 - Roles, Security Rules and Vendor Management

## 36. Why I added user roles

Before Week 7, CampusEats could identify users through Firebase Authentication, but it did not distinguish between students, vendors, and administrators.

In Week 7, I added three user roles:

- Student: Can browse restaurants, place orders, and manage their own orders.
- Vendor: Can manage their own restaurant, menu items, incoming orders, and Daily Special.
- Admin: Can approve vendor applications and manage user roles.

Firebase Authentication still identifies the signed-in user. However, the user's role is now stored in Cloud Firestore.

This helps the application determine which pages and functions should be available to each user.

## 37. How I store user profiles

I created a new top-level collection called `users` in Firestore.

Each user profile uses the Firebase Authentication UID as its document ID.

The structure looks like this:

```text
users
  └── user-uid
      ├── name
      ├── email
      ├── role
      └── createdAt
```

I created `src/services/users.js` to manage user profiles.

When a new user registers, the application creates a Firestore profile with the default role of `student`.

This means users cannot register directly as an admin or vendor through the normal registration process.

I also updated `AuthProvider.jsx` to retrieve the user's Firestore profile and listen for changes to their role.

Other components can now access the user's information through `useAuth()`.

```jsx
const { user, profile, role, loading } = useAuth()
```

If an administrator approves a vendor application, the user's role can update through the Firestore subscription.

## 38. How RoleRoute works

In Week 5, I created `ProtectedRoute.jsx` to restrict certain pages to signed-in users.

However, being signed in does not mean that a user should have access to every page.

For Week 7, I created `RoleRoute.jsx` to restrict pages based on user roles.

For example, only users with the vendor role should be able to access the vendor dashboard.

```jsx
<Route element={<RoleRoute roles={['vendor']} />}>
  <Route path="dashboard" element={<DashboardPage />} />
</Route>
```

The admin page uses a similar structure.

```jsx
<Route element={<RoleRoute roles={['admin']} />}>
  <Route path="admin" element={<AdminPage />} />
</Route>
```

This means students cannot access the vendor dashboard or admin page through normal application navigation.

I also restricted the development-only `/seed` page to administrators.

RoleRoute improves frontend access control, but Firestore Security Rules are still needed to protect the database.

## 39. How I updated the Header

I updated `Header.jsx` to display different navigation links depending on the signed-in user's role.

Students can see the Sell food link, which allows them to apply to become a vendor.

Vendors can see the Dashboard link.

Administrators can see the Admin link.

The Header also displays the current user's name and role.

The existing Vendors, My Orders, Cart, and Log out functionality remains available according to the application's navigation settings.

This helped me understand how conditional rendering can be used to create different interfaces for different types of users.

## 40. How the application is organized in Week 7

The application now includes authentication, shared cart state, role-based navigation, vendor management, and Firestore services.

The updated application structure looks like this:

```text
BrowserRouter
└── AuthProvider
    └── CartProvider
        └── Routes
            └── Layout
                ├── Header
                ├── Outlet
                │   ├── HomePage
                │   ├── VendorPage
                │   ├── LoginPage
                │   ├── RegisterPage
                │   ├── ProtectedRoute
                │   │   ├── CartPage
                │   │   ├── OrdersPage
                │   │   └── BecomeVendorPage
                │   ├── RoleRoute (vendor)
                │   │   └── DashboardPage
                │   ├── RoleRoute (admin)
                │   │   ├── AdminPage
                │   │   └── SeedPage (development only)
                │   └── NotFoundPage
                └── Footer
```

The main service files are:

- `users.js` for creating and managing user profiles.
- `vendors.js` for vendor applications, menu management, and Daily Special management.
- `orders.js` for creating, reading, updating, and cancelling orders.

I also created `useSubscription.js` to reuse Firestore subscription logic instead of repeating the same loading and error handling in several components.

## 41. How I updated the Firestore structure

In Week 7, I added ownership and approval information to the existing restaurant documents.

The updated Firestore structure looks like this:

```text
users
└── user-uid
    ├── name
    ├── email
    └── role

vendors
└── 2417185-jackals-corner
    ├── name
    ├── location
    ├── openHours
    ├── isOpen
    ├── approved
    ├── ownerUid
    └── menu
        └── 2417185-jc-1
            ├── name
            ├── description
            ├── price
            ├── category
            ├── available
            ├── photoUrl
            ├── special
            └── specialEndsAt

orders
└── order-document-id
    ├── studentUid
    ├── studentName
    ├── vendorId
    ├── vendorName
    ├── vendorOwnerUid
    ├── mahallah
    ├── pickupTime
    ├── items
    ├── total
    ├── status
    └── createdAt
```

The `approved` field determines whether a restaurant has been approved by an administrator.

The `ownerUid` field identifies the Firebase user who owns the restaurant.

The `vendorOwnerUid` field in an order identifies which vendor account should receive the order.

These fields are important because the application and security rules use them to identify document ownership.

## 42. How vendor applications work

I created `BecomeVendorPage.jsx` so students can apply to become vendors.

The student enters the following information:

- Restaurant name.
- Restaurant location.
- Opening hours.

The application calls `applyAsVendor()` in `services/vendors.js`.

When the application is submitted, Firestore creates a new vendor document with `approved` set to `false` and `ownerUid` set to the applicant's Firebase UID.

The restaurant starts with `isOpen` set to `false`.

The student remains a student while the application is waiting for approval.

I also updated the Home page's vendor query so that only approved restaurants are displayed.

```javascript
const q = query(
  collection(db, 'vendors'),
  where('approved', '==', true)
)
```

This prevents pending restaurant applications from appearing in the public restaurant list.

## 43. How admin approval works

I created `AdminPage.jsx` so administrators can view pending vendor applications.

The page retrieves restaurants where `approved` is `false`.

When an administrator approves an application, the `approveVendor()` function performs two changes:

1. Sets the restaurant's `approved` field to `true`.
2. Changes the restaurant owner's role from `student` to `vendor`.

I use `writeBatch()` to perform these changes together.

```javascript
export async function approveVendor(vendor) {
  const batch = writeBatch(db)

  batch.update(
    doc(db, 'vendors', vendor.id),
    { approved: true }
  )

  batch.update(
    doc(db, 'users', vendor.ownerUid),
    { role: 'vendor' }
  )

  await batch.commit()
}
```

Using a batch means both changes succeed together or neither is applied.

This prevents situations where a restaurant becomes approved but its owner still has the student role because one of the writes failed.

## 44. How the vendor dashboard works

I created `DashboardPage.jsx` to provide vendors with a page for managing their restaurants.

The dashboard uses the current user's Firebase UID to find the restaurant owned by that user.

```javascript
const q = query(
  collection(db, 'vendors'),
  where('ownerUid', '==', uid)
)
```

The dashboard contains four main sections:

- Restaurant information and open or close control.
- Daily Special management.
- Incoming student orders.
- Menu management.

The vendor can only open the dashboard through the vendor role route.

The dashboard also checks whether the user owns an assigned restaurant and whether that restaurant has been approved.

If the account does not own a restaurant, the dashboard displays a No shop assigned message.

## 45. How vendors receive incoming orders

In Week 6, orders contained the student's UID and the restaurant ID.

For Week 7, I added the `vendorOwnerUid` field so an order can be associated with the restaurant owner's Firebase account.

I updated `VendorPage.jsx` and `HomePage.jsx` to include vendor ownership information in menu items.

```javascript
const items = menu.map((item) => ({
  ...item,
  vendorId: vendor.id,
  vendorName: vendor.name,
  vendorOwnerUid: vendor.ownerUid ?? null,
}))
```

When a student adds food to the cart, the menu item carries its vendor information.

The `placeOrders()` function then stores this information in the order document.

```javascript
vendorId,
vendorName: lines[0].item.vendorName,
vendorOwnerUid: lines[0].item.vendorOwnerUid ?? null,
```

The vendor dashboard uses `subscribeToVendorOrders()` to retrieve orders belonging to the signed-in vendor.

```javascript
const q = query(
  collection(db, 'orders'),
  where('vendorOwnerUid', '==', ownerUid)
)
```

Because this query uses `onSnapshot()`, the dashboard can receive new orders without refreshing the browser.

Orders created before the ownership field was introduced may not appear on the vendor dashboard. New orders need to contain the correct vendorOwnerUid.

## 46. How vendors update order statuses

I created `VendorOrders.jsx` to display incoming orders and allow vendors to update their preparation status.

The available statuses are defined in `services/orders.js`.

```javascript
export const STATUSES = [
  'Received',
  'Preparing',
  'Ready',
  'Collected',
]
```

The order workflow is:

```text
Received
    |
    v
Preparing
    |
    v
Ready
    |
    v
Collected
```

I find the next status using the current order status and its position in the array.

```javascript
const currentIndex = STATUSES.indexOf(order.status)

const next = currentIndex >= 0
  ? STATUSES[currentIndex + 1]
  : undefined
```

For example, when an order is Received, the vendor sees a Mark Preparing button.

When the button is clicked, the application calls `updateOrderStatus()`.

```javascript
return updateDoc(orderRef, {
  status,
})
```

The student and vendor interfaces both listen to Firestore changes.

This allows the student's order status tracker to update when the vendor changes the status.

Collected orders are removed from the active incoming orders list.

The React interface follows the correct status sequence. The required lab security rule restricts vendors to changing the status field, but it does not enforce the complete status sequence at the database level.

## 47. How vendors manage their menus

I created `MenuManager.jsx` so vendors can manage their menu items directly from the dashboard.

The component supports the following operations:

- Add new food items.
- Enter a food name and description.
- Set the price.
- Set the food category.
- Add an optional photo URL.
- Mark food as sold out.
- Restore food availability.
- Delete food items.

The component uses the following functions from `services/vendors.js`:

```javascript
subscribeToMenu()
addMenuItem()
setItemAvailable()
deleteMenuItem()
```

I added validation to prevent empty food names and invalid prices.

I also added a confirmation message before deleting a menu item.

The menu manager uses a Firestore subscription, so changes can appear automatically on the student's restaurant page.

This means vendors no longer need to edit their menu documents manually in Firebase Console.

## 48. How vendors open and close their restaurants

The dashboard includes a checkbox that allows a vendor to change whether their restaurant is open.

The checkbox uses the restaurant's `isOpen` field.

When the vendor changes the checkbox, the application calls `setVendorOpen()`.

```javascript
export function setVendorOpen(vendorId, isOpen) {
  return updateDoc(
    doc(db, 'vendors', vendorId),
    { isOpen }
  )
}
```

This changes the restaurant's open or closed status in Firestore.

Because the restaurant information is loaded through a real-time subscription, the updated status can also appear on the Home page without refreshing.

## 49. How I handled menu photos

Lab 7 introduces Cloud Storage as a way to store uploaded food images.

For my implementation, I used the optional photo URL approach instead of enabling paid Cloud Storage.

The vendor can enter an image URL when adding a menu item.

The URL is saved in the menu document using the `photoUrl` field.

If no URL is provided, the field is stored as `null`.

This allows me to support optional food image references without implementing image uploads or using a paid Firebase Storage plan.

Actual image file uploads are not implemented in my current application.

## 50. Why I added Firestore Security Rules

Before Week 7, I was using Firestore test-mode security rules during development.

Although this made it easier to create and test the application, it did not provide proper access control for users.

I created a `firestore.rules` file in the project root and completed the required security rules from the Week 7 lab sheet.

I then published these rules through Firebase Console.

The rules check authentication, document ownership, user roles, and which fields are being changed.

For example, I use this helper function to check whether someone is authenticated:

```javascript
function signedIn() {
  return request.auth != null;
}
```

I also use an administrator helper function that reads the user's role from their Firestore profile.

The main purpose of these rules is to prevent unauthorized database operations, even when someone tries to bypass the React interface.

## 51. How I protect user profiles

The user profile rules allow users to read their own profiles.

Administrators can also read user profiles.

When a new profile is created by its owner, the role must be `student`.

```javascript
allow create: if isUser(uid)
  && request.resource.data.role == 'student';
```

Users can update their own profile, but they cannot change their own role.

```javascript
allow update: if isAdmin()
  || (
    isUser(uid)
    && request.resource.data.role
      == resource.data.role
  );
```

This prevents students from promoting themselves to admin by directly updating their Firestore documents.

Administrators are allowed to update user roles so they can approve vendor applications.

## 52. How I protect vendor and menu documents

Approved restaurants can be read by everyone.

Pending restaurant applications can be read by their owners and administrators.

Authenticated users can create their own unapproved vendor applications.

Restaurant owners can update their restaurant information, but they cannot change their own approval status or transfer ownership through an ordinary vendor update.

The menu security rule is:

```javascript
match /menu/{itemId} {
  allow read: if true;

  allow write: if isAdmin()
    || (
      signedIn()
      && vendorOwner(vendorId) == request.auth.uid
    );
}
```

Everyone can read menu items because customers need to browse restaurant menus.

Only administrators and the restaurant owner can create, update, or delete menu documents under the lab's ownership-based rule.

This also protects menu fields such as price, availability, special, and specialEndsAt.

## 53. How I protect order creation - TODO 4

I completed TODO 4 to control who can create orders.

```javascript
allow create: if signedIn()
  && request.resource.data.studentUid
    == request.auth.uid
  && request.resource.data.status == 'Received'
  && request.resource.data.vendorOwnerUid
    == vendorOwner(request.resource.data.vendorId);
```

The first condition checks whether the user is authenticated.

The second condition prevents someone from placing an order using another student's UID.

The third condition ensures that new orders start with the Received status.

The final condition checks whether the vendor owner UID in the new order matches the actual restaurant owner.

This helps prevent orders from being assigned to an unrelated vendor account.

## 54. How I protect vendor order updates - TODO 5

I completed TODO 5 so vendors can update the status of their assigned orders.

```javascript
allow update: if signedIn()
  && resource.data.vendorOwnerUid == request.auth.uid
  && request.resource.data
    .diff(resource.data)
    .affectedKeys()
    .hasOnly(['status']);
```

The vendor's Firebase UID must match the vendorOwnerUid stored in the existing order.

I also use `diff()` and `affectedKeys()` to restrict which fields can be changed.

The `hasOnly(['status'])` condition means the vendor can only modify the status field through this rule.

The vendor cannot use this permission to change the student's name, order total, food items, or pickup time.

The required rule does not yet prevent a vendor from skipping order stages or entering an unsupported status through a direct database request.

## 55. How I protect student order updates and cancellation - TODO 6

I completed TODO 6 to restrict changes to student orders.

Students can only change their own order's pickup time while its status is Received.

```javascript
allow update: if signedIn()
  && resource.data.studentUid == request.auth.uid
  && resource.data.status == 'Received'
  && request.resource.data
    .diff(resource.data)
    .affectedKeys()
    .hasOnly(['pickupTime']);
```

Students can also cancel their own orders while the status is Received.

```javascript
allow delete: if signedIn()
  && resource.data.studentUid == request.auth.uid
  && resource.data.status == 'Received';
```

Once the vendor changes the order status to Preparing, the student can no longer cancel it or change the pickup time using these permissions.

This is more secure than only hiding the Save time and Cancel order buttons in React.

Firestore checks the actual request before allowing the operation.

## 56. How I tested my security rules

I used Firebase Rules Playground to simulate database requests from different user accounts.

The Rules Playground allows me to enter a document path, select an operation, and provide the Firebase UID of the user making the request.

The required tests were:

- Allow a student to read their own order.
- Deny a student from changing a restaurant's menu item.
- Deny a student from changing their own role to admin.
- Deny a student from reading another student's order.
- Deny a student from cancelling a Preparing order.
- Deny a student from changing the Daily Special deadline.

I captured screenshots of the simulations for my M2 report.

I also learned that the document path must match the actual Firestore document.

If the document does not exist or the path is incorrect, the simulation may produce an error instead of the expected authorization result.

## 57. My personal feature: Daily Special with Countdown

My matric number is 2417185, so my assigned personal feature is digit 5, which is the Daily Special with Countdown.

I continued improving this feature throughout the React labs.

The development of my personal feature was:

- Week 3: Created a countdown using a fixed end time.
- Week 4: Preserved the countdown while introducing React Router and Context.
- Week 5: Connected the Daily Special to the user's authentication state.
- Week 6: Stored the special and countdown deadline in Firestore.
- Week 7: Allowed vendors to manage the Daily Special directly from their dashboard.

In Week 7, I created `SpecialManager.jsx`.

The component allows the vendor to:

- Select an available menu item as today's special.
- Choose an end date and time.
- Save the Daily Special.
- Edit the current special.
- Replace the current special with another menu item.
- Clear the current special.

This means the vendor no longer needs to manually change the Daily Special through Firebase Console.

## 58. How the Daily Special is stored

The Daily Special continues to use two fields in the menu document:

```javascript
special: true
specialEndsAt: Firestore Timestamp
```

The `special` field identifies the featured menu item.

The `specialEndsAt` field stores the date and time when the countdown ends.

I added the `setDailySpecial()` function to `services/vendors.js`.

The function validates that the selected item exists, that it is available, and that the deadline is in the future.

The selected date is converted into a Firestore Timestamp.

```javascript
const deadline = Timestamp.fromDate(endDate)
```

I use a Firestore batch to assign the new Daily Special and remove the previous special together.

The selected menu item receives:

```javascript
{
  special: true,
  specialEndsAt: deadline
}
```

A previous featured item receives:

```javascript
{
  special: false,
  specialEndsAt: null
}
```

I also added `clearDailySpecial()` so the vendor can remove the featured item.

The countdown uses the deadline saved in Firestore instead of a fixed value inside the React code.

## 59. How the Daily Special updates in real time

The Home page and Vendor page use Firestore subscriptions to retrieve menu data.

When the vendor changes the featured item or its deadline, Firestore sends the updated menu data to the application.

The DailySpecial component receives the new item and its specialEndsAt value.

It uses the Timestamp to calculate the remaining time.

```javascript
const endMilliseconds = item.specialEndsAt?.toMillis?.()
```

The countdown updates every second using the existing timer logic.

This allows students to receive an updated Daily Special without manually refreshing the page.

I also updated the Home page so that the featured item carries the restaurant's name, ID, and owner UID.

This keeps the Daily Special compatible with the vendor order system.

The Home page continues to feature Jackal's Corner specifically, while individual restaurant pages display their own configured special.

## 60. How I protect the Daily Special feature

The Daily Special fields are stored inside restaurant menu documents.

Therefore, the existing menu security rule also protects the feature.

```javascript
allow write: if isAdmin()
  || (
    signedIn()
    && vendorOwner(vendorId) == request.auth.uid
  );
```

A normal student who does not own the restaurant cannot modify its special or specialEndsAt fields.

I used the Rules Playground to simulate a student attempting to update the specialEndsAt field in Jackal's Corner.

I saved the required security evidence as:

```text
docs/m2/fig-3-2-feature-rule.png
```

This demonstrates that the Daily Special is managed by an authorized restaurant owner and protected against unauthorized changes from other students.

## 61. Problems I faced in Week 7

One of the first problems was that my restaurants disappeared from the Home page after I changed the vendor query to retrieve approved restaurants only.

When I checked Firebase Console, the existing restaurant documents did not contain the approved field.

I fixed this by adding the missing approval and ownership information.

Another problem was that deleting a user profile from Firestore did not remove the user's Firebase Authentication account.

I learned that Firebase Authentication and Firestore are separate services.

Deleting a Firestore profile does not automatically delete the authentication account.

I also encountered a problem where the vendor dashboard displayed No shop assigned.

Although the account had the vendor role, the dashboard still needed to find a restaurant with a matching ownerUid.

I checked the Firebase Authentication UID and corrected the restaurant ownership information.

Another issue was that existing orders did not contain vendorOwnerUid.

I needed to place a fresh order after correcting the restaurant ownership.

I also encountered null value errors in Rules Playground when the document path did not correctly identify an existing order.

These problems taught me to check the actual Firestore data instead of assuming every issue comes from the React code.

## 62. How I tested the application

For Week 7, I used separate browser windows to test different accounts.

One window was used for the student account, while another was used for the vendor account.

The main application checks included:

- Registering a new student account.
- Submitting a vendor application.
- Approving a vendor application as an administrator.
- Checking whether the correct navigation links appear.
- Opening the vendor dashboard.
- Placing a student order.
- Receiving an order on the vendor dashboard.
- Changing an order status to Preparing.
- Checking the student's live order tracker.
- Adding a new menu item.
- Marking a menu item as sold out.
- Restoring menu item availability.
- Deleting a menu item.
- Opening and closing the restaurant.
- Configuring the Daily Special.
- Changing its countdown deadline.
- Clearing the Daily Special.
- Testing Firestore security permissions.

I also used these commands during development:

```bash
npm run lint
npm run build
```

The final lint and build results should be checked before creating the Week 7 Git tag.

## 63. M2 screenshot evidence

I saved the screenshots in the `docs/m2/` folder.

The Week 6 evidence consists of:

- `fig-1-1-firestore-shop.png`
- `fig-2-0-order-doc.png`
- `fig-3-1-feature-data.png`

The Week 7 evidence consists of:

- `fig-1-3-vendor-dashboard.png`
- `fig-2-1-playground-allowed.png`
- `fig-2-2-playground-denied.png`
- `fig-2-2-denied-role.png`
- `fig-2-2-denied-other-order.png`
- `fig-2-2-denied-cancel.png`
- `fig-3-2-feature-rule.png`

These screenshots provide evidence of the database structure, vendor dashboard, security rules, and my personal feature.

I also updated REFLECTION.md and AI_USAGE.md to explain what I learned and how I used AI during the lab.

## 64. What the application cannot do yet

CampusEats now supports authentication, user roles, real-time database updates, vendor management, and the required Firestore security rules.

However, it is still a class project and has several limitations.

- There is no real payment processing.
- There is no delivery management system.
- Image uploads through Firebase Cloud Storage are not implemented.
- Menu prices and order totals are not independently validated by a trusted backend.
- Order status transitions are controlled by the React interface but are not fully enforced by the required lab security rules.
- The optional five-minute order cancellation limit is not implemented.
- Daily Specials are configured manually by the vendor rather than scheduled automatically every day.
- The current Daily Special implementation is designed for normal use by one vendor and does not guarantee uniqueness during simultaneous updates from multiple sessions.
- Further security testing and production-level validation would be needed before deploying the application as a real food ordering service.

These limitations do not prevent the application from demonstrating the main Week 7 lab requirements.

## 65. What I learned from Week 7

Week 7 helped me understand how authentication and authorization work together.

I learned that Firebase Authentication identifies the current user, while Firestore profiles can store additional information such as user roles.

I also learned how to use document ownership to control access to restaurant menus and student orders.

The vendor dashboard helped me understand how two different users can interact with the same cloud database in real time.

Another important lesson was learning how Firestore Security Rules protect application data.

Before this lab, I mainly controlled access through React components and conditional rendering.

Now I understand that frontend restrictions are not enough to prevent unauthorized database requests.

I also learned how to extend my Daily Special feature from a simple countdown into a vendor-managed feature with real-time updates and database protection.

Overall, Week 7 made CampusEats more complete by introducing separate student, vendor, and admin responsibilities.

---

# Overall Conclusion - Weeks 1 to 7

CampusEats started as a simple React application with reusable components.

Over the following labs, I added state management, shopping cart functionality, checkout validation, routing, Context, authentication, and Cloud Firestore.

In Week 7, I introduced user roles, vendor applications, admin approval, vendor dashboards, and Firestore Security Rules.

The application now allows students to browse restaurants and place orders, vendors to manage their shops and incoming orders, and administrators to approve vendor applications.

My personal Daily Special feature also developed from a fixed countdown into a Firestore-based feature that vendors can manage directly from their dashboard.

The most important lesson from these labs is that building an application involves more than creating a user interface.

I also need to organize the code properly, validate user input, manage application state, protect database access, and test how the different parts work together.

I used ChatGPT throughout the labs to help me understand concepts, develop code, and troubleshoot problems. I still needed to compare its suggestions with the lab instructions, check my existing files, and test the application myself.

CampusEats is still an educational project, but it now demonstrates many of the main concepts involved in building a modern React application connected to a cloud database.

---
