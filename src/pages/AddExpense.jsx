import { useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  MenuItem,
  Alert,
  Stack
} from '@mui/material';

export default function AddExpense({
  categories = [],
  onAddExpense
}) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (
      !description.trim() ||
      !Number.isFinite(Number(amount)) ||
      Number(amount) <= 0 ||
      !category
    ) {
      setError('Please enter valid expense details.');
      return;
    }

    onAddExpense({
      id: Date.now(),
      description: description.trim(),
      amount: Number(amount),
      category
    });

    setDescription('');
    setAmount('');
    setCategory('');
    setSuccess('Expense added successfully!');
  };

  return (
    <Box sx={{ p: 2 }}>
      <Typography
        variant="h5"
        fontWeight="bold"
        gutterBottom
      >
        Add Expense
      </Typography>

      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Stack spacing={2}>

          {error && <Alert severity="error">{error}</Alert>}

          {success && (
            <Alert severity="success">{success}</Alert>
          )}

          <TextField
            label="Expense Description"
            placeholder="Example: Grocery shopping"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            fullWidth
            required
          />

          <TextField
            label="Amount (CAD)"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            fullWidth
            required
          />

          <TextField
            select
            label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            fullWidth
            required
          >
            {categories.map((cat) => (
              <MenuItem key={cat} value={cat}>
                {cat}
              </MenuItem>
            ))}
          </TextField>

          <Button
            type="submit"
            variant="contained"
            size="large"
            fullWidth
          >
            Add Expense
          </Button>

        </Stack>
      </Box>
    </Box>
  );
}