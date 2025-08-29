import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Alert, Paper } from '@mui/material';

const PaymentForm = ({ amount, onPaymentSuccess }) => {
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [name, setName] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setSuccess(true);
      setLoading(false);
      if (onPaymentSuccess) onPaymentSuccess();
    }, 1500);
  };

  if (success) {
    return (
      <Alert severity="success" sx={{ mt: 3, fontSize: 18, fontWeight: 'bold' }}>
        Payment Successful! 🎉<br />Your booking is confirmed.
      </Alert>
    );
  }

  return (
    <Paper elevation={4} sx={{ p: 4, maxWidth: 400, mx: 'auto', mt: 4 }}>
      <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold', textAlign: 'center' }}>
        Payment Details
      </Typography>
      <Typography variant="subtitle1" sx={{ mb: 3, textAlign: 'center' }}>
        Amount to pay: <b>${amount || '---'}</b>
      </Typography>
      <form onSubmit={handleSubmit}>
        <TextField
          label="Card Number"
          variant="outlined"
          fullWidth
          required
          value={cardNumber}
          onChange={e => setCardNumber(e.target.value)}
          sx={{ mb: 2 }}
          inputProps={{ maxLength: 19, inputMode: 'numeric', pattern: '[0-9 ]*' }}
        />
        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
          <TextField
            label="Expiry (MM/YY)"
            variant="outlined"
            required
            value={expiry}
            onChange={e => setExpiry(e.target.value)}
            inputProps={{ maxLength: 5, pattern: '[0-9/]*' }}
            sx={{ flex: 1 }}
          />
          <TextField
            label="CVV"
            variant="outlined"
            required
            value={cvv}
            onChange={e => setCvv(e.target.value)}
            inputProps={{ maxLength: 4, inputMode: 'numeric', pattern: '[0-9]*' }}
            sx={{ flex: 1 }}
          />
        </Box>
        <TextField
          label="Cardholder Name"
          variant="outlined"
          fullWidth
          required
          value={name}
          onChange={e => setName(e.target.value)}
          sx={{ mb: 3 }}
        />
        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          size="large"
          disabled={loading}
          sx={{ fontWeight: 'bold', fontSize: 18 }}
        >
          {loading ? 'Processing...' : 'Pay Now'}
        </Button>
      </form>
    </Paper>
  );
};

export default PaymentForm; 