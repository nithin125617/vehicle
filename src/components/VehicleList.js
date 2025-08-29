import React, { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Rating,
  Fade,
  Zoom,
  Slide
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import LocalGasStationIcon from '@mui/icons-material/LocalGasStation';
import PeopleIcon from '@mui/icons-material/People';
import SpeedIcon from '@mui/icons-material/Speed';
import StarIcon from '@mui/icons-material/Star';

const VehicleList = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState('name');

  const vehicles = [
    // Sedans
    {
      id: 1,
      name: 'Toyota Camry',
      type: 'Sedan',
      price: 50,
      rating: 4.5,
      fuelType: 'Gasoline',
      seats: 5,
      transmission: 'Automatic',
      image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300&fit=crop',
      available: true
    },
    {
      id: 2,
      name: 'Honda Accord',
      type: 'Sedan',
      price: 55,
      rating: 4.4,
      fuelType: 'Gasoline',
      seats: 5,
      transmission: 'Automatic',
      image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop',
      available: true
    },
    // SUVs
    {
      id: 5,
      name: 'BMW X5',
      type: 'SUV',
      price: 140,
      rating: 4.6,
      fuelType: 'Gasoline',
      seats: 5,
      transmission: 'Automatic',
      image: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=400&h=300&fit=crop',
      available: true
    },
    // Motorcycles
    {
      id: 8,
      name: 'Harley-Davidson Iron 883',
      type: 'Motorcycle',
      price: 100,
      rating: 4.6,
      fuelType: 'Gasoline',
      seats: 2,
      transmission: 'Manual',
      image: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=400&h=300&fit=crop',
      available: true
    },
    {
      id: 12,
      name: 'Honda Gold Wing',
      type: 'Motorcycle',
      price: 110,
      rating: 4.8,
      fuelType: 'Gasoline',
      seats: 2,
      transmission: 'Automatic',
      image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=400&h=300&fit=crop',
      available: true
    }
  ];

  const filteredVehicles = vehicles
    .filter(vehicle => {
      const matchesSearch = vehicle.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           vehicle.type.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType === 'all' || vehicle.type === filterType;
      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price':
          return a.price - b.price;
        case 'rating':
          return b.rating - a.rating;
        default:
          return a.name.localeCompare(b.name);
      }
    });

  const vehicleTypes = ['all', ...new Set(vehicles.map(v => v.type))];

  return (
    <Box sx={{
      position: 'relative',
      minHeight: '100vh',
      width: '100vw',
      overflowX: 'hidden',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: `
          radial-gradient(circle at 20% 80%, rgba(195, 207, 226, 0.4) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(245, 247, 250, 0.4) 0%, transparent 50%),
          radial-gradient(circle at 40% 40%, rgba(183, 201, 226, 0.4) 0%, transparent 50%)
        `,
        animation: 'float 20s ease-in-out infinite',
        '@keyframes float': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%': { transform: 'translateY(-20px) rotate(1deg)' },
          '66%': { transform: 'translateY(10px) rotate(-1deg)' }
        }
      }
    }}>
      <Box sx={{ position: 'relative', zIndex: 1, p: 3 }}>
        <Fade in timeout={800}>
          <Typography 
            variant="h4" 
            component="h1" 
            gutterBottom
            sx={{
              color: '#000000',
              fontWeight: 'bold',
              textAlign: 'center',
              mb: 4,
              textShadow: '0 4px 8px rgba(0,0,0,0.1)',
              animation: 'glow 2s ease-in-out infinite alternate',
              '@keyframes glow': {
                from: { filter: 'drop-shadow(0 0 5px rgba(0,0,0,0.1))' },
                to: { filter: 'drop-shadow(0 0 20px rgba(0,0,0,0.2))' }
              }
            }}
          >
            🚗 Available Vehicles 🏍️
          </Typography>
        </Fade>

        {/* Filters */}
        <Slide direction="up" in timeout={1000}>
          <Box sx={{ 
            mb: 4, 
            display: 'flex', 
            gap: 2, 
            flexWrap: 'wrap',
            p: 3,
            borderRadius: '16px',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            border: '2px solid rgba(44, 62, 80, 0.1)',
            boxShadow: '0 8px 32px rgba(44, 62, 80, 0.1)',
            justifyContent: 'center'
          }}>
            <TextField
              label="Search vehicles"
              variant="outlined"
              size="small"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              sx={{ 
                minWidth: 200,
                '& .MuiOutlinedInput-root': {
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.2)'
                  }
                }
              }}
            />
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <InputLabel>Type</InputLabel>
              <Select
                value={filterType}
                label="Type"
                onChange={(e) => setFilterType(e.target.value)}
                sx={{
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.2)'
                  }
                }}
              >
                {vehicleTypes.map(type => (
                  <MenuItem key={type} value={type}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <InputLabel>Sort by</InputLabel>
              <Select
                value={sortBy}
                label="Sort by"
                onChange={(e) => setSortBy(e.target.value)}
                sx={{
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.2)'
                  }
                }}
              >
                <MenuItem value="name">Name</MenuItem>
                <MenuItem value="price">Price</MenuItem>
                <MenuItem value="rating">Rating</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Slide>

        {/* Vehicle Grid */}
        <Grid container spacing={3} justifyContent="center">
          {filteredVehicles.map((vehicle, index) => (
            <Grid item xs={12} sm={6} md={4} key={vehicle.id}>
              <Zoom in timeout={1200 + index * 100}>
                <Card 
                  sx={{ 
                    height: '100%', 
                    display: 'flex', 
                    flexDirection: 'column',
                    transition: 'all 0.4s ease',
                    cursor: 'pointer',
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(10px)',
                    border: '2px solid rgba(44, 62, 80, 0.1)',
                    borderRadius: '16px',
                    position: 'relative',
                    overflow: 'hidden',
                    boxShadow: '0 8px 32px rgba(44, 62, 80, 0.1)',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: '-100%',
                      width: '100%',
                      height: '100%',
                      background: 'linear-gradient(90deg, transparent, rgba(44, 62, 80, 0.1), transparent)',
                      transition: 'left 0.5s ease',
                      zIndex: 1
                    },
                    '&:hover': {
                      transform: 'translateY(-15px) scale(1.03)',
                      boxShadow: '0 25px 50px rgba(44, 62, 80, 0.2)',
                      border: '2px solid rgba(44, 62, 80, 0.3)',
                      '&::before': {
                        left: '100%'
                      },
                      '& .vehicle-image': {
                        transform: 'scale(1.15)'
                      },
                      '& .vehicle-price': {
                        transform: 'scale(1.1)',
                        color: '#3498db'
                      },
                      '& .vehicle-chip': {
                        transform: 'scale(1.1) rotate(5deg)'
                      },
                      '& .vehicle-stats': {
                        opacity: 1,
                        transform: 'translateY(0)'
                      }
                    }
                  }}
                  onClick={() => navigate(`/vehicle/${vehicle.id}`)}
                >
                  <Box sx={{ position: 'relative', overflow: 'hidden' }}>
                    <CardMedia
                      className="vehicle-image"
                      component="img"
                      height="200"
                      image={vehicle.image}
                      alt={vehicle.name}
                      sx={{
                        transition: 'transform 0.4s ease'
                      }}
                    />
                    <Box
                      className="vehicle-stats"
                      sx={{
                        position: 'absolute',
                        top: 10,
                        right: 10,
                        background: 'rgba(0, 0, 0, 0.8)',
                        color: 'white',
                        borderRadius: 2,
                        p: 1,
                        opacity: 0,
                        transform: 'translateY(-10px)',
                        transition: 'all 0.3s ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 0.5
                      }}
                    >
                      <StarIcon sx={{ fontSize: 16, color: '#FFD700' }} />
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        {vehicle.rating}
                      </Typography>
                    </Box>
                  </Box>
                  <CardContent sx={{ flexGrow: 1, position: 'relative', zIndex: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom sx={{ fontWeight: 'bold' }}>
                      {vehicle.name}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <Rating value={vehicle.rating} precision={0.1} size="small" readOnly />
                      <Typography variant="body2" sx={{ ml: 1 }}>
                        ({vehicle.rating}) - Excellent
                      </Typography>
                    </Box>
                    <Chip 
                      className="vehicle-chip"
                      label={vehicle.type} 
                      size="small" 
                      color="primary" 
                      sx={{ 
                        mb: 2,
                        transition: 'all 0.3s ease',
                        background: 'linear-gradient(45deg, #667eea 30%, #764ba2 90%)',
                        fontWeight: 'bold'
                      }}
                    />
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <LocalGasStationIcon sx={{ fontSize: 16, mr: 0.5, color: '#667eea' }} />
                      <Typography variant="body2">{vehicle.fuelType}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <PeopleIcon sx={{ fontSize: 16, mr: 0.5, color: '#667eea' }} />
                      <Typography variant="body2">{vehicle.seats} seats</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <SpeedIcon sx={{ fontSize: 16, mr: 0.5, color: '#667eea' }} />
                      <Typography variant="body2">{vehicle.transmission}</Typography>
                    </Box>
                    <Typography 
                      className="vehicle-price"
                      variant="h5" 
                      color="primary" 
                      gutterBottom
                      sx={{
                        transition: 'all 0.3s ease',
                        fontWeight: 'bold',
                        background: 'linear-gradient(45deg, #667eea 30%, #764ba2 90%)',
                        backgroundClip: 'text',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                      }}
                    >
                      ${vehicle.price}/day
                    </Typography>
                    <Button
                      variant="contained"
                      fullWidth
                      sx={{ 
                        background: 'linear-gradient(45deg, #667eea 30%, #764ba2 90%)',
                        transition: 'all 0.3s ease',
                        fontWeight: 'bold',
                        '&:hover': {
                          transform: 'translateY(-2px)',
                          boxShadow: '0 8px 20px rgba(102, 126, 234, 0.4)',
                          background: 'linear-gradient(45deg, #5a6fd8 30%, #6a5fa8 90%)'
                        }
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/vehicle/${vehicle.id}`);
                      }}
                    >
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              </Zoom>
            </Grid>
          ))}
        </Grid>

        {filteredVehicles.length === 0 && (
          <Fade in timeout={1000}>
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <DirectionsCarIcon 
                sx={{ 
                  fontSize: 64, 
                  color: 'white', 
                  mb: 2,
                  animation: 'bounce 2s infinite',
                  '@keyframes bounce': {
                    '0%, 20%, 50%, 80%, 100%': { transform: 'translateY(0)' },
                    '40%': { transform: 'translateY(-10px)' },
                    '60%': { transform: 'translateY(-5px)' }
                  }
                }} 
              />
              <Typography variant="h6" sx={{ color: 'white', fontWeight: 'bold' }}>
                No vehicles found matching your criteria
              </Typography>
            </Box>
          </Fade>
        )}
      </Box>
    </Box>
  );
};

export default VehicleList; 