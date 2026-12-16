
# EKart — MERN E-Commerce Mini Project

A beginner-friendly MERN starter with email/password authentication, MongoDB products, database-backed cart, COD orders, admin APIs, and a responsive React storefront.

## Requirements
- Node.js 20+
- MongoDB local service or MongoDB Atlas database

## Windows CMD setup

### 1) Backend
```cmd
cd EKart\Backend
copy .env.example .env
npm install
```
Edit `.env`: set `MONGO_URI` and a long random `JWT_SECRET`. Then:
```cmd
npm run seed
npm run create-admin
npm run dev
```
The API runs at `http://localhost:5000`.

The admin seed reads `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` from Backend `.env`. It does not put credentials in frontend code.

### 2) Frontend (open a second CMD window)
```cmd
cd EKart\Frontend
copy .env.example .env
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## Using EKart
1. Register with name, email, password, and confirmation. Login uses email + password only.
2. Browse products, open a product, add it to cart, and checkout with Cash on Delivery.
3. Orders appear in **My Orders**. Track status from the order detail.
4. Create the admin account with `npm run create-admin` in Backend. Sign in through `/login`; admin users see the Admin link. Visit `/admin` to manage products and orders.
5. Add products from the admin product form. Seed script inserts 120 demo products across the requested categories.

## API overview
- `/api/auth` register, login, logout, me, forgot/reset password, change password
- `/api/products` list, detail
- `/api/cart` get, add, update, remove, clear
- `/api/orders` create COD order, own order list/detail, cancel
- `/api/addresses` list/create/update/delete
- `/api/admin` dashboard, product CRUD, order status updates, user listing/status

## Important implementation notes
- JWT is stored in an HttpOnly cookie. In local development set `COOKIE_SECURE=false`; use HTTPS and `COOKIE_SECURE=true` in production.
- Forgot-password flow returns a reset token only in development so the mini-project can be demonstrated without an email provider. In production, connect an email provider and never return the token in the API response.
- Online payments are intentionally not marked successful. Checkout supports COD; the payment service is structured for a future provider integration.
- Product images use remote Unsplash image URLs. The product catalogue and all transactional data are served by your own API and stored in MongoDB.
- Stock is reserved/decremented atomically during order creation. COD orders start as unpaid.
- For a college mini-project, this is a substantial working foundation, not a production-certified commerce system. Run the manual test checklist below after configuring your own MongoDB.

## Manual test checklist
- [ ] Register, logout, login; verify user exists in MongoDB.
- [ ] Browse/filter/sort products; open product details.
- [ ] Add/update/remove cart items; refresh and verify persistence.
- [ ] Place COD order; verify order exists and stock decreased.
- [ ] View own orders and cancel an eligible pending order.
- [ ] Create admin using the backend script; verify admin dashboard and CRUD.
- [ ] Try admin API as a normal user; expect 403.
- [ ] Run `npm run build` in Frontend.

No live MongoDB instance or payment gateway is bundled, so database connectivity and end-to-end transactions must be verified in your environment.

## UI improvements in the refreshed build
- After a successful customer registration, EKart opens a dedicated welcome page with a **Continue shopping** action and a shortcut to order history.
- Logout now opens a confirmation dialog with **Stay logged in** and **Yes, log out** actions.
- The admin area has a refreshed responsive sidebar, store overview cards, cleaner product/order management screens, customer account status cards, and customer search.
- Fixed the saved-address page loading hook so it uses `useEffect` rather than `useState` for its initial API request.

Note: This remains a college/demo project build. Install dependencies and connect your own MongoDB database using the setup steps above before running it locally.


## Latest UI and demo catalogue update
- Customer profile and saved-address screens have a refreshed responsive layout.
- Customer sign-in includes a separate Admin portal link at `/admin-login`. Admin access is checked against the account role returned by the server; customers cannot promote themselves.
- The demo seed now creates varied products across the eight store categories, with different names, brands, prices and product images.
- **Important:** `npm run seed` deletes the current product catalogue before inserting the demo catalogue. Back up any products you created before running it.
- Admin credentials are created only through `Backend/.env` (`ADMIN_EMAIL`, `ADMIN_PASSWORD`, optional `ADMIN_NAME`) and `npm run create-admin`. Do not add a public admin role selector to customer registration.
