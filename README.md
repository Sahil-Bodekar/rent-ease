# RentEase

Monthly rental platform for furniture and appliances.

**Live demo:** _add your Vercel link here_

## Features

- Register and log in
- Product catalog with categories, rent, deposit and tenure options
- Cart and checkout with delivery date (Cash on Delivery)
- Active rentals, history, extension, return and maintenance requests
- Admin: products, stock, deliveries, pickups, damage charges, users, service cities and reports

## Tech stack

Next.js, Tailwind CSS, MongoDB Atlas (Mongoose), JWT authentication, Vercel

## Run locally

```bash
git clone https://github.com/Sahil-Bodekar/rent-ease.git
cd rent-ease
npm install
```

Create `.env.local`:

```
MONGODB_URI=your-mongodb-connection-string
JWT_SECRET=a-long-random-secret
```

```bash
npm run dev
```

Open http://localhost:3000

## Admin access

Register an account, set its `role` to `admin` in the `users` collection, then log in again.
