# Book_A_Taxi — Front‑End Starter (Vite + React)

A clean starter for a taxi ride booking app with React Router and a validated booking form.

## Quick start

```bash
npm install
npm run dev
```

Open the printed local URL in your browser.

## Pages

- Home — Overview + CTA to book
- About Us — Company background
- Services — List of ride types with deep links to booking (`/book?service=Airport` etc.)
- Contact — Simple contact details
- Book — Booking form with basic validation

## Validation rules (client-side)

- Full name: 2+ chars
- Email: must look like an email
- Phone: 10–15 digits
- Pickup/Dropoff: required
- Date & Time: cannot be in the past
- Service: must be chosen (Standard, XL, Premium, Airport, Parcel)
- Passengers: 1–6 (XL allows up to 6, others up to 4 by default)
- Luggage: 0–6
- Terms: must be accepted

## Build

```bash
npm run build
npm run preview
```
