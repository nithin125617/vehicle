import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Fade,
  Grow,
  Zoom,
  Slide,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemIcon,
  ListItemText
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import TwoWheelerIcon from '@mui/icons-material/TwoWheeler';
import StarIcon from '@mui/icons-material/Star';
import SpeedIcon from '@mui/icons-material/Speed';
import SecurityIcon from '@mui/icons-material/Security';
import SupportIcon from '@mui/icons-material/Support';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CloseIcon from '@mui/icons-material/Close';

const Home = () => {
  const navigate = useNavigate();
  const [selectedFeature, setSelectedFeature] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);

  const features = [
    {
      title: 'Wide Selection',
      description: 'Choose from our extensive fleet of vehicles',
      icon: DirectionsCarIcon,
      details: {
        title: 'Wide Vehicle Selection',
        description: 'We offer the most comprehensive selection of vehicles to meet all your needs.',
        benefits: [
          'Over 50 different vehicle models',
          'Cars, SUVs, trucks, and motorcycles',
          'Electric, hybrid, and gasoline options',
          'Luxury and economy choices',
          'Manual and automatic transmissions',
          '2-seater to 8-seater vehicles'
        ],
        additionalInfo: 'Our fleet is regularly updated with the latest models and maintained to the highest standards for your safety and comfort.'
      }
    },
    {
      title: 'Best Prices',
      description: 'Competitive rates with no hidden fees',
      icon: LocalOfferIcon,
      details: {
        title: 'Best Pricing Guarantee',
        description: 'We offer the most competitive prices in the market with complete transparency.',
        benefits: [
          'No hidden fees or charges',
          'Price match guarantee',
          'Discounts for long-term rentals',
          'Loyalty program benefits',
          'Corporate and group rates',
          'Weekend and holiday specials'
        ],
        additionalInfo: 'Our pricing is transparent and competitive. We regularly compare our rates with competitors to ensure you get the best value.'
      }
    },
    {
      title: 'Secure Payment',
      description: 'Safe and encrypted payment processing',
      icon: SecurityIcon,
      details: {
        title: 'Secure Payment Processing',
        description: 'Your financial information is protected with bank-level security measures.',
        benefits: [
          'SSL encrypted transactions',
          'Multiple payment options',
          'PCI DSS compliance',
          'Fraud protection',
          'Secure data storage',
          '24/7 transaction monitoring'
        ],
        additionalInfo: 'We accept all major credit cards, debit cards, and digital wallets. All transactions are processed through secure payment gateways.'
      }
    },
    {
      title: '24/7 Support',
      description: 'Round-the-clock customer assistance',
      icon: SupportIcon,
      details: {
        title: '24/7 Customer Support',
        description: 'Our dedicated support team is available around the clock to assist you.',
        benefits: [
          '24/7 phone support',
          'Live chat assistance',
          'Email support',
          'Emergency roadside assistance',
          'Multi-language support',
          'Expert vehicle advice'
        ],
        additionalInfo: 'Whether you need help with booking, have questions about your rental, or require emergency assistance, we\'re here to help anytime.'
      }
    },
    {
      title: 'Flexible Options',
      description: 'Customize your rental experience',
      icon: SpeedIcon,
      details: {
        title: 'Flexible Rental Options',
        description: 'We offer flexible rental terms and options to suit your specific needs.',
        benefits: [
          'Hourly, daily, weekly rentals',
          'One-way rentals available',
          'Early pickup and late return',
          'Additional driver options',
          'Child seat rentals',
          'GPS and insurance add-ons'
        ],
        additionalInfo: 'Need a vehicle for just a few hours or several weeks? We have flexible options to accommodate your schedule and requirements.'
      }
    },
    {
      title: 'Multiple Locations',
      description: 'Convenient pickup and drop-off points',
      icon: LocationOnIcon,
      details: {
        title: 'Multiple Convenient Locations',
        description: 'Access our vehicles from multiple locations across the city and beyond.',
        benefits: [
          'Airport locations',
          'Downtown pickup points',
          'Hotel delivery service',
          'Home delivery available',
          'Suburban locations',
          'Cross-city rentals'
        ],
        additionalInfo: 'With locations at major airports, downtown areas, and suburban centers, we make it easy to pick up and return your rental vehicle.'
      }
    },
    {
      title: 'Quality Service',
      description: 'Premium customer experience',
      icon: StarIcon,
      details: {
        title: 'Premium Quality Service',
        description: 'We pride ourselves on delivering exceptional service and maintaining high-quality vehicles.',
        benefits: [
          'Regular vehicle maintenance',
          'Clean and sanitized vehicles',
          'Professional staff training',
          'Customer satisfaction guarantee',
          'Quick check-in process',
          'Personalized service'
        ],
        additionalInfo: 'Every vehicle in our fleet undergoes regular maintenance and cleaning to ensure your safety and comfort during your rental.'
      }
    },
    {
      title: 'Easy Booking',
      description: 'Simple and fast reservation process',
      icon: TwoWheelerIcon,
      details: {
        title: 'Easy Online Booking',
        description: 'Book your vehicle quickly and easily through our user-friendly platform.',
        benefits: [
          'Instant online booking',
          'Mobile app available',
          'Real-time availability',
          'Quick reservation process',
          'Booking modifications',
          'Digital documentation'
        ],
        additionalInfo: 'Our streamlined booking process takes just minutes to complete, and you can modify or cancel your reservation easily.'
      }
    }
  ];

  const handleFeatureClick = (feature) => {
    setSelectedFeature(feature);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedFeature(null);
  };

  const featuredVehicles = [
    {
      id: 1,
      name: 'Toyota Camry',
      type: 'Sedan',
      price: 50,
      image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300&fit=crop'
    },
    {
      id: 4,
      name: 'BMW X5',
      type: 'SUV',
      price: 140,
      image: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=400&h=300&fit=crop'
    },
    {
      id: 6,
      name: 'Harley-Davidson Iron 883',
      type: 'Cruiser',
      price: 100,
      image: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=400&h=300&fit=crop'
    }
  ];

  return (
    <Box sx={{
      position: 'relative',
      minHeight: '100vh',
      width: '100vw',
      background: '#ffffff',
      overflow: 'hidden'
    }}>
      <Box sx={{ position: 'relative', zIndex: 1, p: 3 }}>
        {/* Hero Section */}
        <Fade in timeout={800}>
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography 
              variant="h2" 
              component="h1" 
              gutterBottom
              sx={{
                color: '#000000',
                fontWeight: 'bold',
                textAlign: 'center',
                mb: 4,
                fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' }
              }}
            >
              🚗 Welcome to Vehicle Rental System 🏍️
            </Typography>
            <Typography 
              variant="h5" 
              sx={{ 
                color: '#000000', 
                mb: 4, 
                fontWeight: 'medium'
              }}
            >
              Discover the perfect vehicle for your journey
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/vehicles')}
              sx={{
                background: 'linear-gradient(45deg, #2c3e50 30%, #34495e 90%)',
                color: 'white',
                fontWeight: 'bold',
                px: 4,
                py: 2,
                fontSize: '1.2rem',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(44, 62, 80, 0.3)',
                '&:hover': {
                  transform: 'translateY(-3px)',
                  boxShadow: '0 8px 25px rgba(44, 62, 80, 0.4)',
                  background: 'linear-gradient(45deg, #34495e 30%, #2c3e50 90%)'
                }
              }}
            >
              Browse Vehicles
            </Button>
          </Box>
        </Fade>

        {/* Why Choose Us Section */}
        <Slide direction="up" in timeout={1000}>
          <Box sx={{ mb: 6 }}>
            <Typography 
              variant="h3" 
              component="h2" 
              gutterBottom
              sx={{
                textAlign: 'center',
                color: '#000000',
                fontWeight: 'bold',
                mb: 4
              }}
            >
              Why Choose Us?
            </Typography>
            <Grid container spacing={3} sx={{ justifyContent: 'center' }}>
              {features.map((feature, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <Zoom in timeout={1200 + index * 200}>
                    <Card 
                      sx={{ 
                        height: '320px',
                        width: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        background: 'rgba(255, 255, 255, 0.95)',
                        backdropFilter: 'blur(10px)',
                        border: '2px solid rgba(44, 62, 80, 0.1)',
                        borderRadius: '16px',
                        transition: 'all 0.4s ease',
                        cursor: 'pointer',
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
                          transform: 'translateY(-10px) scale(1.05)',
                          boxShadow: '0 20px 40px rgba(44, 62, 80, 0.2)',
                          border: '2px solid rgba(44, 62, 80, 0.3)',
                          '&::before': {
                            left: '100%'
                          },
                          '& .feature-icon': {
                            transform: 'scale(1.1) rotate(5deg)',
                            color: '#3498db'
                          }
                        }
                      }}
                      onClick={() => handleFeatureClick(feature)}
                    >
                      <CardContent sx={{ 
                        flexGrow: 1, 
                        display: 'flex', 
                        flexDirection: 'column', 
                        justifyContent: 'space-between',
                        position: 'relative',
                        zIndex: 2,
                        textAlign: 'center',
                        p: 3
                      }}>
                        <Box>
                          <Box sx={{ 
                            display: 'flex', 
                            justifyContent: 'center', 
                            mb: 3 
                          }}>
                            <feature.icon 
                              className="feature-icon"
                              sx={{ 
                                fontSize: 48, 
                                color: '#2c3e50',
                                transition: 'all 0.3s ease'
                              }} 
                            />
                          </Box>
                          <Typography 
                            variant="h6" 
                            component="h3" 
                            gutterBottom
                            sx={{ 
                              fontWeight: 'bold',
                              minHeight: '48px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: '#2c3e50'
                            }}
                          >
                            {feature.title}
                          </Typography>
                          <Typography 
                            variant="body2" 
                            sx={{ 
                              color: '#666',
                              minHeight: '60px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center'
                            }}
                          >
                            {feature.description}
                          </Typography>
                        </Box>
                        <Typography 
                          variant="caption" 
                          sx={{ 
                            color: '#3498db',
                            fontWeight: 'bold',
                            mt: 2
                          }}
                        >
                          Click for details →
                        </Typography>
                      </CardContent>
                    </Card>
                  </Zoom>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Slide>

        {/* Featured Vehicles Section */}
        <Slide direction="up" in timeout={1200}>
          <Box sx={{ mb: 6 }}>
            <Typography 
              variant="h3" 
              component="h2" 
              gutterBottom
              sx={{
                textAlign: 'center',
                color: '#2c3e50',
                fontWeight: 'bold',
                mb: 4,
                textShadow: '2px 2px 4px rgba(255,255,255,0.5)'
              }}
            >
              Featured Vehicles
            </Typography>
            <Grid container spacing={3} justifyContent="center">
              {featuredVehicles.map((vehicle, index) => (
                <Grid item xs={12} sm={6} md={4} key={vehicle.id}>
                  <Grow in timeout={1400 + index * 200}>
                    <Card 
                      sx={{ 
                        height: '100%',
                        transition: 'all 0.4s ease',
                        cursor: 'pointer',
                        background: 'rgba(255, 255, 255, 0.95)',
                        backdropFilter: 'blur(10px)',
                        border: '2px solid rgba(44, 62, 80, 0.1)',
                        borderRadius: '16px',
                        boxShadow: '0 8px 32px rgba(44, 62, 80, 0.1)',
                        '&:hover': {
                          transform: 'translateY(-10px) scale(1.03)',
                          boxShadow: '0 20px 40px rgba(44, 62, 80, 0.2)',
                          border: '2px solid rgba(44, 62, 80, 0.3)'
                        }
                      }}
                      onClick={() => navigate(`/vehicle/${vehicle.id}`)}
                    >
                      <CardMedia
                        component="img"
                        height="200"
                        image={vehicle.image}
                        alt={vehicle.name}
                        sx={{ 
                          transition: 'transform 0.4s ease',
                          borderRadius: '14px 14px 0 0'
                        }}
                      />
                      <CardContent>
                        <Typography variant="h6" component="h3" gutterBottom sx={{ fontWeight: 'bold', color: '#2c3e50' }}>
                          {vehicle.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          {vehicle.type}
                        </Typography>
                        <Typography variant="h5" color="primary" sx={{ fontWeight: 'bold', color: '#3498db' }}>
                          ${vehicle.price}/day
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grow>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Slide>

        {/* Our Numbers Section */}
        <Slide direction="up" in timeout={1400}>
          <Box sx={{ mb: 6 }}>
            <Typography 
              variant="h3" 
              component="h2" 
              gutterBottom
              sx={{
                textAlign: 'center',
                color: '#2c3e50',
                fontWeight: 'bold',
                mb: 4,
                textShadow: '2px 2px 4px rgba(255,255,255,0.5)'
              }}
            >
              Our Numbers
            </Typography>
            <Grid container spacing={4} sx={{ justifyContent: 'center' }}>
              {[
                { number: '500+', label: 'Happy Customers' },
                { number: '50+', label: 'Vehicle Models' },
                { number: '24/7', label: 'Support Available' },
                { number: '4.8★', label: 'Average Rating' }
              ].map((stat, index) => (
                <Grid item xs={6} md={3} key={index}>
                  <Grow in timeout={1500 + index * 300}>
                    <Box sx={{ 
                      textAlign: 'center',
                      p: 3,
                      background: 'rgba(255, 255, 255, 0.95)',
                      borderRadius: '16px',
                      backdropFilter: 'blur(10px)',
                      border: '2px solid rgba(44, 62, 80, 0.1)',
                      boxShadow: '0 8px 32px rgba(44, 62, 80, 0.1)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-5px)',
                        boxShadow: '0 15px 35px rgba(44, 62, 80, 0.2)',
                        border: '2px solid rgba(44, 62, 80, 0.3)'
                      }
                    }}>
                      <Typography variant="h3" sx={{ color: '#2c3e50', fontWeight: 'bold', mb: 1 }}>
                        {stat.number}
                      </Typography>
                      <Typography variant="body1" sx={{ color: '#666', fontWeight: 'medium' }}>
                        {stat.label}
                      </Typography>
                    </Box>
                  </Grow>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Slide>
      </Box>

      {/* Feature Details Dialog */}
      <Dialog 
        open={openDialog} 
        onClose={handleCloseDialog}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            borderRadius: 3
          }
        }}
      >
        {selectedFeature && (
          <>
            <DialogTitle sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 2,
              color: '#1976d2',
              fontWeight: 'bold'
            }}>
              <selectedFeature.icon sx={{ fontSize: 32 }} />
              {selectedFeature.details.title}
            </DialogTitle>
            <DialogContent>
              <Typography variant="body1" paragraph sx={{ mb: 3 }}>
                {selectedFeature.details.description}
              </Typography>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                Key Benefits:
              </Typography>
              <List>
                {selectedFeature.details.benefits.map((benefit, index) => (
                  <ListItem key={index} sx={{ py: 0.5 }}>
                    <ListItemIcon>
                      <CheckCircleIcon sx={{ color: '#4caf50' }} />
                    </ListItemIcon>
                    <ListItemText primary={benefit} />
                  </ListItem>
                ))}
              </List>
              <Typography variant="body2" sx={{ mt: 3, fontStyle: 'italic', color: '#666' }}>
                {selectedFeature.details.additionalInfo}
              </Typography>
            </DialogContent>
            <DialogActions>
              <Button 
                onClick={handleCloseDialog}
                startIcon={<CloseIcon />}
                sx={{ 
                  color: '#1976d2',
                  fontWeight: 'bold'
                }}
              >
                Close
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default Home; 