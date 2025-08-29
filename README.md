# Vehicle Rental System

A modern, responsive vehicle rental management system built with React and Material-UI. This application provides a complete solution for browsing, booking, and managing vehicle rentals.

## Features

### 🚗 Vehicle Management
- **Browse Vehicles**: View all available vehicles with detailed information
- **Search & Filter**: Search vehicles by name or type, filter by vehicle category
- **Sort Options**: Sort vehicles by name, price, or rating
- **Detailed Views**: Comprehensive vehicle information including features, specifications, and rental terms

### 📅 Booking System
- **Multi-step Booking Process**: Intuitive 3-step booking wizard
- **Date Selection**: Pick pickup and return dates with time selection
- **Personal Information**: Collect customer details and driver's license information
- **Price Calculation**: Automatic calculation of rental costs
- **Booking Confirmation**: Review and confirm booking details

### 📋 Booking Management
- **Booking History**: View all past and current bookings
- **Status Tracking**: Track booking status (upcoming, completed, cancelled)
- **Booking Actions**: Cancel upcoming bookings or rebook completed ones
- **Tabbed Interface**: Organized view of different booking statuses

### 🎨 User Interface
- **Modern Design**: Clean, professional interface using Material-UI
- **Responsive Layout**: Works seamlessly on desktop, tablet, and mobile devices
- **Interactive Elements**: Hover effects, animations, and smooth transitions
- **Accessibility**: Keyboard navigation and screen reader support

## Technology Stack

- **Frontend Framework**: React 18
- **UI Library**: Material-UI (MUI) v5
- **Routing**: React Router DOM
- **Date Handling**: date-fns
- **Styling**: CSS3 with custom animations

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd vehicle-rental-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
src/
├── components/          # React components
│   ├── Navbar.js       # Navigation bar
│   ├── Home.js         # Home page with hero section
│   ├── VehicleList.js  # Vehicle browsing and filtering
│   ├── VehicleDetail.js # Detailed vehicle view
│   ├── BookingForm.js  # Multi-step booking form
│   └── MyBookings.js   # Booking management
├── App.js              # Main application component
├── App.css             # Global styles
└── index.js            # Application entry point
```

## Features in Detail

### Home Page
- Hero section with call-to-action
- Feature highlights (Wide Selection, 24/7 Service, Secure Payment)
- Featured vehicles showcase
- Responsive design with gradient backgrounds

### Vehicle List
- Grid layout of vehicle cards
- Search functionality
- Filter by vehicle type (Sedan, SUV, Luxury, etc.)
- Sort by name, price, or rating
- Vehicle cards with images, ratings, and key details

### Vehicle Details
- Large vehicle image gallery
- Comprehensive vehicle information
- Feature list with icons
- Rental terms and conditions
- Quick booking action

### Booking Form
- **Step 1**: Date and time selection
- **Step 2**: Personal information collection
- **Step 3**: Booking summary and confirmation
- Form validation with error handling
- Real-time price calculation

### My Bookings
- Tabbed interface for different booking statuses
- Detailed booking information
- Action buttons for booking management
- Status indicators with icons

## Customization

### Adding New Vehicles
To add new vehicles, modify the `vehicles` array in `VehicleList.js`:

```javascript
const vehicles = [
  {
    id: 7,
    name: 'New Vehicle Name',
    type: 'Vehicle Type',
    price: 75,
    rating: 4.6,
    fuelType: 'Fuel Type',
    seats: 5,
    transmission: 'Transmission Type',
    image: 'vehicle-image-url',
    available: true
  }
];
```

### Styling Customization
- Modify the theme in `App.js` to change colors and typography
- Update `App.css` for custom animations and effects
- Use Material-UI's theming system for consistent styling

## Future Enhancements

- **User Authentication**: Login/signup system
- **Payment Integration**: Stripe or PayPal integration
- **Admin Panel**: Vehicle and booking management for administrators
- **Real-time Updates**: WebSocket integration for live booking status
- **Mobile App**: React Native version
- **Backend API**: Node.js/Express backend with database
- **Email Notifications**: Booking confirmations and reminders
- **Review System**: Customer reviews and ratings
- **Location Services**: Pickup/drop-off location selection

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions, please open an issue in the GitHub repository or contact the development team.

---

**Note**: This is a frontend demonstration application. In a production environment, you would need to integrate with a backend API for data persistence, user authentication, and payment processing.
