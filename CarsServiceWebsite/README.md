# AutoCare - Professional Car Service Website

A comprehensive full-stack web application for a professional car service center, featuring a modern, responsive frontend with smooth animations and a robust backend API for managing services and bookings.

## Features

### Frontend
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean and professional interface with gradient themes
- **Smooth Animations**: Interactive animations including fade-in, slide-up, and scale effects
- **Multiple Pages**:
  - Home page with featured services and statistics
  - Services page with detailed service information and packages
  - About page with team information and company values
  - Booking page with reservation form
  - Contact page with contact form and FAQ section
- **Interactive Features**:
  - Mobile navigation menu
  - Form validation
  - Success notifications
  - FAQ accordion
  - Scroll-to-top button
  - Parallax effects

### Backend
- **Express.js Server**: RESTful API for managing services and bookings
- **Data Persistence**: JSON-based data storage
- **Complete CRUD Operations**: Create, read, update, delete services and bookings
- **Validation**: Input validation for bookings and services
- **Error Handling**: Comprehensive error handling and status codes
- **API Endpoints**:
  - GET/POST/PUT/DELETE services
  - GET/POST/PUT/DELETE bookings
  - Booking status management (pending, confirmed, cancelled, completed)
  - Booking statistics and filtering

## Project Structure

```
CarsServiceWebsite/
├── public/                          # Frontend files
│   ├── index.html                  # Homepage
│   ├── services.html               # Services page
│   ├── about.html                  # About page
│   ├── booking.html                # Booking page
│   ├── contact.html                # Contact page
│   ├── css/
│   │   └── styles.css              # Main stylesheet with animations
│   ├── js/
│   │   └── script.js               # Frontend JavaScript
│   └── images/                     # Image directory
├── models/
│   ├── Service.js                  # Service model
│   └── Booking.js                  # Booking model
├── controllers/
│   ├── serviceController.js        # Service business logic
│   └── bookingController.js        # Booking business logic
├── routes/
│   ├── serviceRoutes.js            # Service API routes
│   └── bookingRoutes.js            # Booking API routes
├── data/
│   ├── services.json               # Services data storage
│   └── bookings.json               # Bookings data storage
├── server.js                       # Express server setup
├── package.json                    # Dependencies configuration
└── README.md                       # This file
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

### Steps to Run

1. **Navigate to the project directory**:
   ```bash
   cd CarsServiceWebsite
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

4. **Access the application**:
   - Frontend: `http://localhost:5000`
   - API: `http://localhost:5000/api`

## API Endpoints

### Services API

#### Get All Services
```
GET /api/services
```

#### Get Service by ID
```
GET /api/services/:id
```

#### Create Service
```
POST /api/services
Body: { name, description, price, duration, icon }
```

#### Update Service
```
PUT /api/services/:id
Body: { updated fields }
```

#### Delete Service
```
DELETE /api/services/:id
```

#### Filter by Price Range
```
GET /api/services/filter/price?minPrice=50&maxPrice=200
```

#### Filter by Duration
```
GET /api/services/filter/duration?duration=120
```

### Bookings API

#### Get All Bookings
```
GET /api/bookings
```

#### Get Booking by ID
```
GET /api/bookings/:id
```

#### Get Bookings by Email
```
GET /api/bookings/email/:email
```

#### Create Booking
```
POST /api/bookings
Body: { name, email, phone, carModel, service, date, time, description }
```

#### Update Booking
```
PUT /api/bookings/:id
Body: { updated fields }
```

#### Confirm Booking
```
PUT /api/bookings/:id/confirm
```

#### Cancel Booking
```
PUT /api/bookings/:id/cancel
```

#### Complete Booking
```
PUT /api/bookings/:id/complete
```

#### Delete Booking
```
DELETE /api/bookings/:id
```

#### Get Bookings by Status
```
GET /api/bookings/status/:status
Statuses: pending, confirmed, cancelled, completed
```

#### Get Bookings by Date
```
GET /api/bookings/date/:date
Format: YYYY-MM-DD
```

#### Get Booking Statistics
```
GET /api/bookings/statistics/all
```

## Services Offered

### Default Services (Auto-created on first run)
1. **Regular Maintenance** - $99 (120 mins)
2. **Oil Change** - $79 (30 mins)
3. **Tire Service** - $149 (90 mins)
4. **Battery Service** - $89 (45 mins)
5. **Brake Service** - $129 (60 mins)
6. **AC & Cooling Service** - $109 (75 mins)

## Technologies Used

### Frontend
- HTML5
- CSS3 (with animations and transitions)
- Vanilla JavaScript
- Font Awesome Icons
- Google Fonts

### Backend
- Node.js
- Express.js
- UUID (for unique IDs)
- CORS
- Body Parser

## Features Highlights

### Animations & Effects
- Fade-in animations on page load
- Slide-up animations for cards
- Scale-in animations for feature boxes
- Parallax effect on hero section
- Smooth scroll behavior
- Hover effects on interactive elements
- Wave animation in hero background

### Forms
- Real-time validation
- Email validation
- Phone number validation
- Car model validation
- Date selection (future dates only)
- Time slot selection
- Error messaging

### User Experience
- Mobile-responsive hamburger menu
- Sticky navigation bar
- Scroll-to-top button
- Success notifications
- FAQ accordion
- Interactive counter animations
- Smooth page transitions

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Data Management

### Local Storage
- Services data stored in `data/services.json`
- Bookings data stored in `data/bookings.json`
- Data persists across server restarts

### Auto-Initialization
- Default services are automatically created on first run if they don't exist
- Services and bookings are initialized with unique IDs (UUID)

## Customization

### Colors
Edit the CSS variables in `public/css/styles.css`:
```css
:root {
    --primary-color: #e74c3c;
    --secondary-color: #3498db;
    --dark-color: #2c3e50;
    /* ... */
}
```

### Services
Create new services via the API or edit `data/services.json` directly.

### Contact Information
Update contact details in the footer sections across all HTML pages.

## Future Enhancements

1. Database integration (MongoDB/MySQL)
2. User authentication
3. Payment gateway integration
4. Email notifications
5. Admin dashboard
6. Service history tracking
7. Customer reviews and ratings
8. Loyalty program
9. Appointment reminders
10. Multi-language support

## License
ISC

## Author
AutoCare Team

## Support
For questions or issues, please contact:
- Email: support@autocare.com
- Phone: +1 (555) 123-4567
- Address: 123 Main Street, City, State

---

**Made with ❤️ for your car care needs**
