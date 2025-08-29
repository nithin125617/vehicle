import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';

const Navbar = () => {
  return (
    <AppBar position="static" sx={{ 
      background: 'rgba(25, 118, 210, 0.7)',
      backdropFilter: 'blur(12px)',
      boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
      borderBottom: '1.5px solid rgba(255,255,255,0.18)'
    }}>
      <Toolbar>
        <DirectionsCarIcon sx={{ 
          mr: 2, 
          animation: 'bounce 2s cubic-bezier(.68,-0.55,.27,1.55) infinite',
          filter: 'drop-shadow(0 2px 8px rgba(33,203,243,0.2))',
          fontSize: 32,
          '@keyframes bounce': {
            '0%, 20%, 50%, 80%, 100%': {
              transform: 'translateY(0)'
            },
            '40%': {
              transform: 'translateY(-10px)'
            },
            '60%': {
              transform: 'translateY(-5px)'
            }
          }
        }} />
        <Typography variant="h6" component="div" sx={{ 
          flexGrow: 1,
          fontWeight: 'bold',
          textShadow: '2px 2px 4px rgba(0,0,0,0.15)'
        }}>
          Vehicle Rental System
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button 
            color="inherit" 
            component={RouterLink} 
            to="/"
            sx={{
              position: 'relative',
              overflow: 'hidden',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 4px 12px rgba(255,255,255,0.3)',
                '&::before': {
                  transform: 'translateX(0)'
                }
              },
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: '-100%',
                width: '100%',
                height: '100%',
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                transition: 'transform 0.5s ease'
              }
            }}
          >
            Home
          </Button>
          <Button 
            color="inherit" 
            component={RouterLink} 
            to="/vehicles"
            sx={{
              position: 'relative',
              overflow: 'hidden',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 4px 12px rgba(255,255,255,0.3)',
                '&::before': {
                  transform: 'translateX(0)'
                }
              },
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: '-100%',
                width: '100%',
                height: '100%',
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                transition: 'transform 0.5s ease'
              }
            }}
          >
            Vehicles
          </Button>
          <Button 
            color="inherit" 
            component={RouterLink} 
            to="/my-bookings"
            sx={{
              position: 'relative',
              overflow: 'hidden',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 4px 12px rgba(255,255,255,0.3)',
                '&::before': {
                  transform: 'translateX(0)'
                }
              },
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: '-100%',
                width: '100%',
                height: '100%',
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                transition: 'transform 0.5s ease'
              }
            }}
          >
            My Bookings
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar; 