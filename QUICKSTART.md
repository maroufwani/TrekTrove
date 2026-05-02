# TrekTrove - Quick Start Guide

## Installation

### Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Default URLs
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Admin Login: http://localhost:3000/admin/login

## Creating Test Data

### Create Admin User (MongoDB Shell)
```javascript
use trektrove
db.users.insertOne({
  name: "Admin",
  email: "admin@test.com",
  password: "$2a$10$YourHashedPasswordHere",
  role: "admin",
  isActive: true,
  createdAt: new Date()
})
```

### Create Sample Trip
```javascript
db.trips.insertOne({
  title: "Bali Adventure",
  destination: "Bali, Indonesia",
  durationDays: 7,
  tripType: "Adventure",
  description: "Experience the beauty of Bali",
  basePrice: 1299,
  whatsIncluded: ["Accommodation", "Meals", "Transportation"],
  whatsNotIncluded: ["Flights", "Travel Insurance"],
  status: "active",
  images: [{url: "https://example.com/bali.jpg", isPrimary: true}],
  itinerary: [
    {day: 1, title: "Arrival", description: "Check-in and welcome dinner"},
    {day: 2, title: "Temple Tour", description: "Visit ancient temples"}
  ],
  availableDates: [{
    startDate: new Date("2025-12-01"),
    endDate: new Date("2025-12-08"),
    capacity: 20,
    bookedSlots: 0
  }]
})
```

## Testing the Application

1. **Register a Client Account**
   - Go to http://localhost:3000/register
   - Fill in the registration form
   - Login and explore the client dashboard

2. **Browse Trips**
   - Visit http://localhost:3000/trips
   - Use filters to search trips
   - Click on a trip to view details

3. **Admin Access**
   - Go to http://localhost:3000/admin/login
   - Login with admin credentials
   - Access admin dashboard and management panels

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/trektrove
JWT_SECRET=your_secret_key_min_32_characters
STRIPE_SECRET_KEY=sk_test_...
EMAIL_HOST=smtp.gmail.com
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
```

### Frontend (.env)
```
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

## Common Issues

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check MONGODB_URI in .env

### Email Not Sending
- Use Gmail App Password instead of regular password
- Enable "Less secure app access" in Gmail settings

### Payment Not Working
- Verify Stripe keys are correct
- Use Stripe test cards: 4242 4242 4242 4242

## Next Steps
- Customize the UI colors in tailwind.config.js
- Add trip images to your database
- Configure production environment variables
- Set up MongoDB Atlas for production
- Deploy to Vercel (frontend) and Heroku (backend)
