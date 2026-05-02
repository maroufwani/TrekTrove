# TrekTrove - Travel Agency Management System

A comprehensive web-based platform for a travel agency, built with the MERN stack (MongoDB, Express.js, React, Node.js) and styled with Tailwind CSS.

## Features

### Public Website
- **Homepage**: Hero banner, featured trips, testimonials, and call-to-action
- **Trip Listing**: Browse all trips with advanced filtering (destination, price, type, dates)
- **Trip Details**: Comprehensive trip information with itinerary, pricing, and booking options
- **Search Functionality**: Search trips by name, destination, or description

### Client Area
- **User Registration & Authentication**: Secure JWT-based authentication
- **Personal Dashboard**: View booking summary and quick actions
- **Profile Management**: Update personal information and change password
- **Booking Management**: View all bookings, cancel bookings, track booking status
- **Secure Payment Integration**: Stripe integration for secure payments

### Admin Area
- **Dashboard**: Overview of revenue, bookings, trips, and clients
- **Trip Management**: Full CRUD operations for trips, itineraries, and available dates
- **Booking Management**: View and manage all bookings, update status
- **Client Management**: View all registered clients, enable/disable accounts
- **Sales Management**: Create and manage promotional sales and discounts

## Tech Stack

### Backend
- **Node.js** with **Express.js**
- **MongoDB** with **Mongoose** ODM
- **JWT** for authentication
- **Bcrypt** for password hashing
- **Stripe** for payment processing
- **Nodemailer** for email notifications

### Frontend
- **React** (SPA)
- **React Router** for navigation
- **Axios** for API calls
- **Tailwind CSS** for styling
- **React Icons** for icons
- **React Hot Toast** for notifications

## Project Structure

```
TrekLove/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── tripController.js
│   │   ├── bookingController.js
│   │   ├── saleController.js
│   │   └── adminController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Trip.js
│   │   ├── Booking.js
│   │   └── Sale.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── tripRoutes.js
│   │   ├── bookingRoutes.js
│   │   ├── saleRoutes.js
│   │   └── adminRoutes.js
│   ├── utils/
│   │   ├── generateToken.js
│   │   └── emailService.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.jsx
│   │   │   │   ├── Footer.jsx
│   │   │   │   └── AdminLayout.jsx
│   │   │   ├── PrivateRoute.jsx
│   │   │   └── AdminRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Trips.jsx
│   │   │   ├── TripDetail.jsx
│   │   │   ├── BookingConfirmation.jsx
│   │   │   ├── auth/
│   │   │   │   ├── Login.jsx
│   │   │   │   └── Register.jsx
│   │   │   ├── client/
│   │   │   │   ├── Dashboard.jsx
│   │   │   │   ├── Profile.jsx
│   │   │   │   └── MyBookings.jsx
│   │   │   └── admin/
│   │   │       ├── AdminLogin.jsx
│   │   │       ├── AdminDashboard.jsx
│   │   │       ├── AdminTrips.jsx
│   │   │       ├── AdminBookings.jsx
│   │   │       ├── AdminClients.jsx
│   │   │       └── AdminSales.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.cjs
│   ├── tailwind.config.js
│   └── vite.config.js
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- Stripe account for payment processing
- Email service (Gmail, SendGrid, etc.)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_email_password
EMAIL_FROM=noreply@trektrove.com
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
FRONTEND_URL=http://localhost:3000
```

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (optional for Stripe):
```bash
VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication Routes (`/api/v1/auth`)
- `POST /register` - Register new user
- `POST /login` - Login user
- `GET /profile` - Get user profile (protected)
- `PUT /profile` - Update user profile (protected)
- `POST /forgot-password` - Request password reset
- `POST /reset-password` - Reset password

### Trip Routes (`/api/v1/trips`)
- `GET /` - Get all active trips (with filters)
- `GET /featured` - Get featured trips
- `GET /search` - Search trips
- `GET /:id` - Get trip by ID

### Booking Routes (`/api/v1/bookings`)
- `POST /` - Create new booking (protected)
- `GET /my-bookings` - Get user's bookings (protected)
- `GET /:id` - Get booking by ID (protected)
- `PUT /:id/cancel` - Cancel booking (protected)

### Sale Routes (`/api/v1/sales`)
- `GET /` - Get all sales
- `GET /active` - Get active sales

### Admin Routes (`/api/v1/admin`)
All routes require admin authentication

- `GET /dashboard` - Get dashboard statistics
- `GET /bookings` - Get all bookings
- `PUT /bookings/:id` - Update booking status
- `GET /clients` - Get all clients
- `PUT /clients/:id/disable` - Disable/enable user
- `POST /trips` - Create new trip
- `PUT /trips/:id` - Update trip
- `DELETE /trips/:id` - Delete trip
- `POST /sales` - Create new sale
- `PUT /sales/:id` - Update sale
- `DELETE /sales/:id` - Delete sale

## User Roles

### Client
- Browse and search trips
- Book trips and make payments
- Manage profile
- View and cancel bookings

### Admin
- Full access to admin dashboard
- Manage all trips (CRUD operations)
- Manage bookings and update status
- View and manage clients
- Create and manage sales/discounts

## Creating an Admin User

To create an admin user, you can use MongoDB Compass or the MongoDB shell:

```javascript
db.users.insertOne({
  name: "Admin User",
  email: "admin@trektrove.com",
  password: "$2a$10$hashedPasswordHere", // Use bcrypt to hash password
  role: "admin",
  isActive: true,
  createdAt: new Date()
})
```

Or register a normal user and update their role in the database:
```javascript
db.users.updateOne(
  { email: "user@example.com" },
  { $set: { role: "admin" } }
)
```

## Database Schema

### Users Collection
- name, email, password (hashed), role (client/admin), isActive, createdAt

### Trips Collection
- title, destination, durationDays, tripType, description, basePrice
- whatsIncluded, whatsNotIncluded, status, images, itinerary
- availableDates (array), saleId (reference)

### Bookings Collection
- userId, tripId, departureId, bookingDate, status
- totalAmount, paymentDetails, travelers (array)

### Sales Collection
- name, discountType, discountValue, startDate, endDate, isActive

## Features Highlights

### Security
- JWT-based stateless authentication
- Password hashing with bcrypt
- Protected routes with role-based access control
- HTTPS/TLS for data transmission
- Input validation and sanitization

### Performance
- Efficient MongoDB queries with indexing
- Optimized React components
- Lazy loading and code splitting ready
- RESTful API design

### User Experience
- Responsive design (mobile, tablet, desktop)
- Intuitive navigation
- Real-time notifications with toast messages
- Loading states and error handling
- Clean and modern UI with Tailwind CSS

## Development Notes

- The payment integration uses Stripe test mode by default
- Email notifications require valid SMTP configuration
- MongoDB Atlas is recommended for production
- Environment variables must be properly configured
- CORS is configured for localhost development

## Production Deployment

### Backend
- Deploy to Heroku, AWS, or DigitalOcean
- Use MongoDB Atlas for database
- Set production environment variables
- Enable HTTPS
- Configure proper CORS origins

### Frontend
- Build for production: `npm run build`
- Deploy to Vercel, Netlify, or AWS S3/CloudFront
- Update API URL to production backend
- Configure Stripe production keys

## License

MIT License

## Support

For issues and questions, please contact support@trektrove.com
