import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box } from '@mui/material';
import Navbar from './components/Navbar';
import Home from './components/Home';
import VehicleList from './components/VehicleList';
import VehicleDetail from './components/VehicleDetail';
import BookingForm from './components/BookingForm';
import MyBookings from './components/MyBookings';
import './App.css';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box sx={{ 
          width: '100vw', 
          minHeight: '100vh',
          overflowX: 'hidden'
        }}>
          <Navbar />
          <Box sx={{ width: '100%' }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/vehicles" element={<VehicleList />} />
              <Route path="/vehicle/:id" element={<VehicleDetail />} />
              <Route path="/book/:vehicleId" element={<BookingForm />} />
              <Route path="/my-bookings" element={<MyBookings />} />
            </Routes>
          </Box>
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;
