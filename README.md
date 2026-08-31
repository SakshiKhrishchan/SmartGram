# SmartGram – Wakare Digital Grampanchayat Portal

SmartGram is a Next.js and Express/MongoDB portal for Wakare citizen services. It includes registration, JWT login, role-based administration, property records, house/water tax, clearly labelled demo payments, receipts, complaints, notices, and support requests.

## Setup

1. Copy `backend/.env.example` to `backend/.env`, then set `MONGO_URI` and a strong `JWT_SECRET`.
2. Install root dependencies: `npm install`.
3. Install frontend dependencies: `cd Frontend/Frontend && npm install`.
4. Seed realistic demo data: from the project root run `npm run seed`.
5. Start the API: `npm run dev` (port 5000).
6. Start the UI in another terminal: `cd Frontend/Frontend && npm run dev` (port 3000).

Set `NEXT_PUBLIC_API_URL=http://localhost:5000/api` in `Frontend/Frontend/.env.local` if using a non-default backend address.

## Demo accounts

- Admin: `admin@smartgram.local` / `Admin@12345`
- Citizen: `asha.patil@example.com` / `Citizen@123`

The payment flow is deliberately a **demo** transaction (`PAYMENT_MODE=demo`): it creates a real payment and receipt record in MongoDB but transfers no money. Replace it with Razorpay verification only after adding valid gateway credentials.
