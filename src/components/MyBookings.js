import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  Button,
  Tabs,
  Tab,
  CardMedia,
  Divider
} from '@mui/material';
import { format } from 'date-fns';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ScheduleIcon from '@mui/icons-material/Schedule';
import CancelIcon from '@mui/icons-material/Cancel';

const MyBookings = () => {
  const [activeTab, setActiveTab] = useState(0);

  // Mock booking data - in a real app, this would come from an API
  const bookings = [
    {
      id: 1,
      vehicle: {
        name: 'Toyota Camry',
        type: 'Sedan',
        image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop'
      },
      pickupDate: '2024-01-15',
      returnDate: '2024-01-17',
      pickupTime: '09:00',
      returnTime: '17:00',
      totalPrice: 150,
      status: 'completed',
      bookingDate: '2024-01-10'
    },
    {
      id: 2,
      vehicle: {
        name: 'Honda CR-V',
        type: 'SUV',
        image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop'
      },
      pickupDate: '2024-01-25',
      returnDate: '2024-01-28',
      pickupTime: '10:00',
      returnTime: '18:00',
      totalPrice: 210,
      status: 'upcoming',
      bookingDate: '2024-01-12'
    },
    {
      id: 3,
      vehicle: {
        name: 'BMW 3 Series',
        type: 'Luxury',
        image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop'
      },
      pickupDate: '2024-01-05',
      returnDate: '2024-01-07',
      pickupTime: '11:00',
      returnTime: '16:00',
      totalPrice: 240,
      status: 'cancelled',
      bookingDate: '2024-01-01'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'upcoming':
        return 'primary';
      case 'cancelled':
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircleIcon />;
      case 'upcoming':
        return <ScheduleIcon />;
      case 'cancelled':
        return <CancelIcon />;
      default:
        return <DirectionsCarIcon />;
    }
  };

  const filteredBookings = bookings.filter(booking => {
    if (activeTab === 0) return booking.status === 'upcoming';
    if (activeTab === 1) return booking.status === 'completed';
    if (activeTab === 2) return booking.status === 'cancelled';
    return true;
  });

  const handleCancelBooking = (bookingId) => {
    // In a real app, this would call an API to cancel the booking
    alert('Booking cancellation request sent. You will receive a confirmation email shortly.');
  };

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        My Bookings
      </Typography>

      <Tabs
        value={activeTab}
        onChange={(e, newValue) => setActiveTab(newValue)}
        sx={{ mb: 3 }}
      >
        <Tab label="Upcoming" />
        <Tab label="Completed" />
        <Tab label="Cancelled" />
      </Tabs>

      {filteredBookings.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <DirectionsCarIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" color="text.secondary">
            No {activeTab === 0 ? 'upcoming' : activeTab === 1 ? 'completed' : 'cancelled'} bookings found
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {filteredBookings.map((booking) => (
            <Grid item xs={12} key={booking.id}>
              <Card>
                <Grid container>
                  <Grid item xs={12} md={3}>
                    <CardMedia
                      component="img"
                      height="200"
                      image={booking.vehicle.image}
                      alt={booking.vehicle.name}
                    />
                  </Grid>
                  <Grid item xs={12} md={9}>
                    <CardContent>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Box>
                          <Typography variant="h6" gutterBottom>
                            {booking.vehicle.name}
                          </Typography>
                          <Chip 
                            label={booking.vehicle.type} 
                            size="small" 
                            color="primary" 
                            sx={{ mr: 1 }}
                          />
                          <Chip
                            icon={getStatusIcon(booking.status)}
                            label={booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                            color={getStatusColor(booking.status)}
                            size="small"
                          />
                        </Box>
                        <Typography variant="h5" color="primary">
                          ${booking.totalPrice}
                        </Typography>
                      </Box>

                      <Grid container spacing={2} sx={{ mb: 2 }}>
                        <Grid item xs={12} sm={6}>
                          <Typography variant="body2" color="text.secondary">
                            Pickup Date
                          </Typography>
                          <Typography variant="body1">
                            {format(new Date(booking.pickupDate), 'MMM dd, yyyy')} at {booking.pickupTime}
                          </Typography>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <Typography variant="body2" color="text.secondary">
                            Return Date
                          </Typography>
                          <Typography variant="body1">
                            {format(new Date(booking.returnDate), 'MMM dd, yyyy')} at {booking.returnTime}
                          </Typography>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <Typography variant="body2" color="text.secondary">
                            Booking Date
                          </Typography>
                          <Typography variant="body1">
                            {format(new Date(booking.bookingDate), 'MMM dd, yyyy')}
                          </Typography>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <Typography variant="body2" color="text.secondary">
                            Duration
                          </Typography>
                          <Typography variant="body1">
                            {Math.ceil((new Date(booking.returnDate) - new Date(booking.pickupDate)) / (1000 * 60 * 60 * 24))} days
                          </Typography>
                        </Grid>
                      </Grid>

                      <Divider sx={{ my: 2 }} />

                      <Box sx={{ display: 'flex', gap: 2 }}>
                        <Button variant="outlined" size="small">
                          View Details
                        </Button>
                        {booking.status === 'upcoming' && (
                          <Button 
                            variant="outlined" 
                            color="error" 
                            size="small"
                            onClick={() => handleCancelBooking(booking.id)}
                          >
                            Cancel Booking
                          </Button>
                        )}
                        {booking.status === 'completed' && (
                          <Button variant="outlined" size="small">
                            Book Again
                          </Button>
                        )}
                      </Box>
                    </CardContent>
                  </Grid>
                </Grid>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default MyBookings; 