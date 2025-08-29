import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Grid,
  Stepper,
  Step,
  StepLabel
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { format, addDays, differenceInDays } from 'date-fns';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const BookingForm = () => {
  const { vehicleId } = useParams();
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [bookingData, setBookingData] = useState({
    pickupDate: format(addDays(new Date(), 1), 'yyyy-MM-dd'),
    returnDate: format(addDays(new Date(), 2), 'yyyy-MM-dd'),
    pickupTime: '09:00',
    returnTime: '17:00',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    licenseNumber: '',
    insurance: 'basic',
    additionalServices: []
  });

  const [errors, setErrors] = useState({});

  // Mock vehicle data
  const vehicle = {
    id: parseInt(vehicleId),
    name: 'Toyota Camry',
    type: 'Sedan',
    price: 50,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop'
  };

  const steps = ['Select Dates', 'Personal Information', 'Review & Confirm'];

  const additionalServices = [
    { id: 'gps', name: 'GPS Navigation', price: 10 },
    { id: 'childSeat', name: 'Child Safety Seat', price: 15 },
    { id: 'insurance', name: 'Additional Insurance', price: 25 },
    { id: 'roadside', name: 'Roadside Assistance', price: 5 }
  ];

  const calculateTotalDays = () => {
    const pickup = new Date(bookingData.pickupDate);
    const returnDate = new Date(bookingData.returnDate);
    return differenceInDays(returnDate, pickup) + 1;
  };

  const calculateTotalPrice = () => {
    const days = calculateTotalDays();
    const basePrice = days * vehicle.price;
    const servicesPrice = bookingData.additionalServices.reduce((total, serviceId) => {
      const service = additionalServices.find(s => s.id === serviceId);
      return total + (service ? service.days * service.price : 0);
    }, 0);
    return basePrice + servicesPrice;
  };

  const handleInputChange = (field, value) => {
    setBookingData(prev => ({
      ...prev,
      [field]: value
    }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateStep = (step) => {
    const newErrors = {};

    if (step === 0) {
      if (!bookingData.pickupDate) newErrors.pickupDate = 'Pickup date is required';
      if (!bookingData.returnDate) newErrors.returnDate = 'Return date is required';
      if (new Date(bookingData.returnDate) <= new Date(bookingData.pickupDate)) {
        newErrors.returnDate = 'Return date must be after pickup date';
      }
    }

    if (step === 1) {
      if (!bookingData.firstName) newErrors.firstName = 'First name is required';
      if (!bookingData.lastName) newErrors.lastName = 'Last name is required';
      if (!bookingData.email) newErrors.email = 'Email is required';
      if (!bookingData.phone) newErrors.phone = 'Phone number is required';
      if (!bookingData.licenseNumber) newErrors.licenseNumber = 'License number is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(activeStep)) {
      setActiveStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    setActiveStep(prev => prev - 1);
  };

  const handleSubmit = () => {
    // In a real app, this would send the booking data to an API
    alert('Booking confirmed! You will receive a confirmation email shortly.');
    navigate('/my-bookings');
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Pickup Date"
                type="date"
                value={bookingData.pickupDate}
                onChange={(e) => handleInputChange('pickupDate', e.target.value)}
                error={!!errors.pickupDate}
                helperText={errors.pickupDate}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Return Date"
                type="date"
                value={bookingData.returnDate}
                onChange={(e) => handleInputChange('returnDate', e.target.value)}
                error={!!errors.returnDate}
                helperText={errors.returnDate}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Pickup Time"
                type="time"
                value={bookingData.pickupTime}
                onChange={(e) => handleInputChange('pickupTime', e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Return Time"
                type="time"
                value={bookingData.returnTime}
                onChange={(e) => handleInputChange('returnTime', e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>
        );

      case 1:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="First Name"
                value={bookingData.firstName}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                error={!!errors.firstName}
                helperText={errors.firstName}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Last Name"
                value={bookingData.lastName}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                error={!!errors.lastName}
                helperText={errors.lastName}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={bookingData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                error={!!errors.email}
                helperText={errors.email}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Phone Number"
                value={bookingData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                error={!!errors.phone}
                helperText={errors.phone}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Driver's License Number"
                value={bookingData.licenseNumber}
                onChange={(e) => handleInputChange('licenseNumber', e.target.value)}
                error={!!errors.licenseNumber}
                helperText={errors.licenseNumber}
              />
            </Grid>
          </Grid>
        );

      case 2:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Booking Summary
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Typography variant="body1">
                  <strong>Vehicle:</strong> {vehicle.name}
                </Typography>
                <Typography variant="body1">
                  <strong>Pickup:</strong> {format(new Date(bookingData.pickupDate), 'MMM dd, yyyy')} at {bookingData.pickupTime}
                </Typography>
                <Typography variant="body1">
                  <strong>Return:</strong> {format(new Date(bookingData.returnDate), 'MMM dd, yyyy')} at {bookingData.returnTime}
                </Typography>
                <Typography variant="body1">
                  <strong>Duration:</strong> {calculateTotalDays()} days
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="h6" gutterBottom>
                  Price Breakdown
                </Typography>
                <Typography variant="body1">
                  Base Price: ${vehicle.price} × {calculateTotalDays()} days = ${vehicle.price * calculateTotalDays()}
                </Typography>
                <Typography variant="h5" color="primary" sx={{ mt: 2 }}>
                  Total: ${calculateTotalPrice()}
                </Typography>
              </Grid>
            </Grid>
          </Box>
        );

      default:
        return null;
    }
  };

  return (
    <Box>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate(`/vehicle/${vehicleId}`)}
        sx={{ mb: 3 }}
      >
        Back to Vehicle
      </Button>

      <Typography variant="h4" component="h1" gutterBottom>
        Book Your Vehicle
      </Typography>

      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
                {steps.map((label) => (
                  <Step key={label}>
                    <StepLabel>{label}</StepLabel>
                  </Step>
                ))}
              </Stepper>

              {renderStepContent(activeStep)}

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
                <Button
                  disabled={activeStep === 0}
                  onClick={handleBack}
                >
                  Back
                </Button>
                <Button
                  variant="contained"
                  onClick={activeStep === steps.length - 1 ? handleSubmit : handleNext}
                >
                  {activeStep === steps.length - 1 ? 'Confirm Booking' : 'Next'}
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Vehicle Details
              </Typography>
              <img
                src={vehicle.image}
                alt={vehicle.name}
                style={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 8, marginBottom: 16 }}
              />
              <Typography variant="h6">{vehicle.name}</Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {vehicle.type}
              </Typography>
              <Typography variant="h5" color="primary">
                ${vehicle.price}/day
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default BookingForm; 