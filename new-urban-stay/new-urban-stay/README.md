# New Urban Stay — property website

React + Vite site for two furnished stays (1BHK and 1RK), each with its own location, price, photos and Airbnb link.

```bash
npm install
npm run dev     # local dev server
npm run build   # production build in /dist
```

- `src/data/property.js` — all text, prices, locations, Airbnb links, photo names
- `public/images/logo/` — logo and favicon
- `public/images/property/1bhk/` and `/1rk/` — photos for each property

## Connect the booking form (Google Forms)
"Book now" opens your Google Form in a new tab, pre-filling the property, dates, nights and guests the visitor already chose.

1. Go to forms.google.com and create a form with: Full name, Phone / WhatsApp, Property (dropdown with options exactly `1BHK` and `1RK`), Number of days. Optional: Check-in date, Check-out date, Guests.
2. Click ⋮ → **Get pre-filled link**, type a dummy answer in each field, click **Get link**, and open the link.
3. In that link, copy the part up to `/viewform` into `form.url`, and each `entry.123456789` into `form.entries` in `src/data/property.js`.
4. In the form's **Responses** tab, link a Google Sheet and turn on email notifications.
