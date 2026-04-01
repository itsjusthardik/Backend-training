# 🚗 AutoCare - Quick Setup Guide

## Project Overview
AutoCare is a full-stack web application for a professional car service center. It features a modern, responsive website with a robust backend API for managing services and bookings.

## 📋 What's Included

### Frontend ✨
- 5 responsive HTML pages (Home, Services, About, Booking, Contact)
- Beautiful CSS with animations and effects
- Interactive JavaScript for form handling and UX
- Mobile-friendly hamburger menu
- Form validation and success notifications
- FAQ accordion with smooth transitions

### Backend 🔧
- Express.js REST API
- Service management (CRUD operations)
- Booking management with status tracking
- Input validation
- JSON-based data storage

## 🚀 Quick Start

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start the Server
```bash
npm start
```

The server will start at `http://localhost:5000`

### Step 3: Access the Website
Open your browser and go to:
```
http://localhost:5000
```

## 📂 Project Structure

```
CarsServiceWebsite/
├── public/                     # Frontend files
│   ├── index.html             # Homepage
│   ├── services.html          # Services listing
│   ├── about.html             # About company
│   ├── booking.html           # Booking form
│   ├── contact.html           # Contact & FAQ
│   ├── css/styles.css         # All styling & animations
│   └── js/script.js           # All interactivity
├── models/                    # Data models
│   ├── Service.js
│   └── Booking.js
├── controllers/               # Business logic
│   ├── serviceController.js
│   └── bookingController.js
├── routes/                    # API routes
│   ├── serviceRoutes.js
│   └── bookingRoutes.js
├── data/                      # Data storage
│   ├── services.json
│   └── bookings.json
├── server.js                  # Express server
└── package.json               # Dependencies
```

## 🎨 Features

### Frontend Features
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Smooth animations (fade-in, slide-up, scale)
- ✅ Interactive navigation
- ✅ Form validation
- ✅ Success notifications
- ✅ FAQ accordion
- ✅ Parallax effects
- ✅ Scroll-to-top button

### Backend Features
- ✅ RESTful API
- ✅ Service CRUD operations
- ✅ Booking management
- ✅ Status tracking
- ✅ Input validation
- ✅ JSON data persistence

## 📱 Pages Included

### 1. **Homepage** (index.html)
- Hero section with CTA
- Featured services showcase
- Why choose us section
- Statistics counter
- Call to action

### 2. **Services** (services.html)
- Detailed service listings
- Service packages
- Pricing information
- Features and benefits

### 3. **About** (about.html)
- Company information
- Team members
- Core values
- Certifications & affiliations

### 4. **Booking** (booking.html)
- Online booking form
- Service selection
- Date & time picker
- Contact information
- Package details

### 5. **Contact** (contact.html)
- Contact form
- Location & hours
- Contact information
- Interactive map
- FAQ section with accordion

## 🔌 API Endpoints

### Services
```
GET    /api/services              # Get all services
GET    /api/services/:id          # Get specific service
POST   /api/services              # Create service
PUT    /api/services/:id          # Update service
DELETE /api/services/:id          # Delete service
```

### Bookings
```
GET    /api/bookings              # Get all bookings
GET    /api/bookings/:id          # Get specific booking
GET    /api/bookings/email/:email # Get user's bookings
POST   /api/bookings              # Create booking
PUT    /api/bookings/:id          # Update booking
PUT    /api/bookings/:id/confirm  # Confirm booking
PUT    /api/bookings/:id/cancel   # Cancel booking
DELETE /api/bookings/:id          # Delete booking
```

## 🛠️ Default Services

The system comes with 6 default services:

1. **Regular Maintenance** - $99 (120 mins)
2. **Oil Change** - $79 (30 mins)
3. **Tire Service** - $149 (90 mins)
4. **Battery Service** - $89 (45 mins)
5. **Brake Service** - $129 (60 mins)
6. **AC & Cooling Service** - $109 (75 mins)

These are automatically created on first run.

## 📊 Data Storage

Currently using JSON files for storage:
- `data/services.json` - Stores all services
- `data/bookings.json` - Stores all bookings

Data persists across server restarts.

## 🎯 Customization

### Change Colors
Edit `public/css/styles.css` CSS variables:
```css
:root {
    --primary-color: #e74c3c;   /* Change this */
    --secondary-color: #3498db;
    /* ... */
}
```

### Add More Services
Via API:
```bash
POST /api/services
{
  "name": "New Service",
  "description": "Service description",
  "price": 199,
  "duration": 120,
  "icon": "fas fa-icon"
}
```

### Update Contact Info
Edit the footer in HTML files:
- index.html
- services.html
- about.html
- booking.html
- contact.html

## 🔮 Future Enhancements

- [ ] Database integration (MongoDB/MySQL)
- [ ] User authentication
- [ ] Payment gateway
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Customer reviews
- [ ] Service history
- [ ] Loyalty program
- [ ] Multi-language support

## 📝 Scripts

```bash
npm start        # Start production server
npm run dev      # Start with nodemon (auto-reload)
npm install      # Install dependencies
```

## 🐛 Troubleshooting

### Port 5000 already in use?
Change the port in server.js:
```javascript
const PORT = process.env.PORT || 3000; // Use 3000 instead
```

### Dependencies not installing?
```bash
npm cache clean --force
npm install
```

### Changes not showing?
- Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)
- Restart the server with `npm start`

## 📞 Support

For issues or questions:
- Email: support@autocare.com
- Phone: +1 (555) 123-4567

## 📄 License

ISC License - Feel free to use and modify!

---

**Happy coding! 🎉**

Your car service website is ready to go!
