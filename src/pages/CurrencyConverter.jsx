import { useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  MenuItem,
  Button,
  Card,
  CardContent,
  Stack,
  Alert,
  CircularProgress
} from '@mui/material';

const currencies = ['CAD', 'INR', 'USD', 'EUR'];

export default function CurrencyConverter() {
  const [amount, setAmount] = useState('');
  const [from, setFrom] = useState('CAD');
  const [to, setTo] = useState('INR');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [empty, setEmpty] = useState(false);

  const handleConvert = async () => {
    setError('');
    setResult(null);
    setEmpty(false);

    const value = Number(amount);

    if (!Number.isFinite(value) || value <= 0) {
      setError('Please enter a valid amount.');
      return;
    }

    if (from === to) {
      setResult(`${value.toFixed(2)} ${to}`);
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `https://api.frankfurter.dev/v2/rate/${from}/${to}`
      );

      if (!response.ok) {
        throw new Error('Unable to fetch exchange rates.');
      }

      const data = await response.json();
      const rate = data?.rate;

      if (!Number.isFinite(rate) || rate <= 0) {
        setEmpty(true);
        return;
      }

      const converted = value * rate;

      setResult(`${converted.toFixed(2)} ${to}`);

    } catch {
      setError(
        'Unable to retrieve exchange rates. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: 2 }}>
      <Typography
        variant="h5"
        fontWeight="bold"
        gutterBottom
      >
        Currency Converter
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Convert money using the latest available exchange rates.
      </Typography>

      <Card>
        <CardContent>
          <Stack spacing={2}>

            <TextField
              label="Amount"
              type="number"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              disabled={loading}
              fullWidth
            />

            <TextField
              select
              label="From Currency"
              value={from}
              onChange={e => setFrom(e.target.value)}
              disabled={loading}
              fullWidth
            >
              {currencies.map(currency => (
                <MenuItem key={currency} value={currency}>
                  {currency}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              select
              label="To Currency"
              value={to}
              onChange={e => setTo(e.target.value)}
              disabled={loading}
              fullWidth
            >
              {currencies.map(currency => (
                <MenuItem key={currency} value={currency}>
                  {currency}
                </MenuItem>
              ))}
            </TextField>

            <Button
              variant="contained"
              size="large"
              onClick={handleConvert}
              disabled={loading}
              fullWidth
            >
              Convert Currency
            </Button>

            {loading && (
              <Box sx={{ textAlign: 'center' }}>
                <CircularProgress />
                <Typography>
                  Loading exchange rates...
                </Typography>
              </Box>
            )}

            {error && (
              <Alert severity="error">{error}</Alert>
            )}

            {empty && (
              <Alert severity="info">
                No exchange rate available.
              </Alert>
            )}

            {result !== null && (
              <Alert severity="success">
                <Typography>Converted Amount</Typography>

                <Typography variant="h5" fontWeight="bold">
                  {result}
                </Typography>
              </Alert>
            )}

            <Typography
              variant="caption"
              color="text.secondary"
            >
              Exchange rate data provided by Frankfurter API.
            </Typography>

          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}