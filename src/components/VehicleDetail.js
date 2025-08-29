import React from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Chip,
  Rating,
  Divider,
  List,
  ListItem,
  ListItemText
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import LocalGasStationIcon from '@mui/icons-material/LocalGasStation';
import PeopleIcon from '@mui/icons-material/People';
import SettingsIcon from '@mui/icons-material/Settings';
import SpeedIcon from '@mui/icons-material/Speed';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const VehicleDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock vehicle data - in a real app, this would come from an API
  const vehicle = {
    id: parseInt(id),
    name: 'Toyota Camry',
    type: 'Sedan',
    price: 50,
    rating: 4.5,
    fuelType: 'Gasoline',
    seats: 5,
    transmission: 'Automatic',
    year: 2022,
    mileage: '15,000 miles',
    features: [
      'Bluetooth Connectivity',
      'Backup Camera',
      'Cruise Control',
      'Air Conditioning',
      'USB Charging',
      'GPS Navigation'
    ],
    description: 'The Toyota Camry is a reliable and comfortable sedan perfect for both city driving and long road trips. With excellent fuel efficiency and a spacious interior, it\'s an ideal choice for families and business travelers.',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&h=400&fit=crop',
    available: true
  };

  const handleBookNow = () => {
    navigate(`/book/${vehicle.id}`);
  };

  return (
    <Box>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate('/vehicles')}
        sx={{ mb: 3 }}
      >
        Back to Vehicles
      </Button>

      <Grid container spacing={4}>
        {/* Vehicle Image */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardMedia
              component="img"
              height="400"
              image={vehicle.image}
              alt={vehicle.name}
            />
          </Card>
        </Grid>

        {/* Vehicle Details */}
        <Grid item xs={12} md={6}>
          <Box>
            <Typography variant="h4" component="h1" gutterBottom>
              {vehicle.name}
            </Typography>
            
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Rating value={vehicle.rating} precision={0.1} readOnly />
              <Typography variant="body1" sx={{ ml: 1 }}>
                ({vehicle.rating}) - Excellent
              </Typography>
            </Box>

            <Chip 
              label={vehicle.type} 
              color="primary" 
              size="large"
              sx={{ mb: 2 }}
            />

            <Typography variant="h3" color="primary" gutterBottom>
              ${vehicle.price}/day
            </Typography>

            <Typography variant="body1" color="text.secondary" paragraph>
              {vehicle.description}
            </Typography>

            <Button
              variant="contained"
              size="large"
              fullWidth
              onClick={handleBookNow}
              sx={{ mb: 3 }}
            >
              Book Now
            </Button>

            <Divider sx={{ my: 3 }} />

            {/* Quick Specs */}
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <LocalGasStationIcon sx={{ mr: 1, color: 'text.secondary' }} />
                  <Typography variant="body2">
                    {vehicle.fuelType}
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <PeopleIcon sx={{ mr: 1, color: 'text.secondary' }} />
                  <Typography variant="body2">
                    {vehicle.seats} seats
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <SettingsIcon sx={{ mr: 1, color: 'text.secondary' }} />
                  <Typography variant="body2">
                    {vehicle.transmission}
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <SpeedIcon sx={{ mr: 1, color: 'text.secondary' }} />
                  <Typography variant="body2">
                    {vehicle.mileage}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </Grid>

        {/* Features */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h5" gutterBottom>
                Features & Amenities
              </Typography>
              <Grid container spacing={2}>
                {vehicle.features.map((feature, index) => (
                  <Grid item xs={12} sm={6} md={4} key={index}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <CheckCircleIcon sx={{ mr: 1, color: 'success.main' }} />
                      <Typography variant="body2">
                        {feature}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Rental Terms */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h5" gutterBottom>
                Rental Terms
              </Typography>
              <List>
                <ListItem>
                  <ListItemText 
                    primary="Minimum rental period: 1 day"
                    secondary="You can rent this vehicle for as little as one day"
                  />
                </ListItem>
                <ListItem>
                  <ListItemText 
                    primary="Insurance included"
                    secondary="Basic insurance coverage is included in the rental price"
                  />
                </ListItem>
                <ListItem>
                  <ListItemText 
                    primary="Free cancellation"
                    secondary="Cancel your booking up to 24 hours before pickup"
                  />
                </ListItem>
                <ListItem>
                  <ListItemText 
                    primary="24/7 roadside assistance"
                    secondary="We provide 24/7 roadside assistance for all rentals"
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default VehicleDetail; 