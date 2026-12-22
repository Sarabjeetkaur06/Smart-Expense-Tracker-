import { useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  Stack,
  LinearProgress,
  Alert
} from '@mui/material';

export default function BudgetManager({
  categories = [],
  expenses = [],
  budgets = {},
  onAddCategory,
  onUpdateBudget
}) {
  const [newCategory, setNewCategory] = useState('');
  const [budgetInputs, setBudgetInputs] = useState({});
  const [error, setError] = useState('');

  const handleAddCategory = () => {
    const name = newCategory.trim();

    if (!name) {
      setError('Please enter a category name.');
      return;
    }

    if (categories.some(
      cat => cat.toLowerCase() === name.toLowerCase()
    )) {
      setError('This category already exists.');
      return;
    }

    onAddCategory(name);
    setNewCategory('');
    setError('');
  };

  const handleSaveBudget = (category) => {
    const amount = Number(budgetInputs[category]);

    if (!Number.isFinite(amount) || amount <= 0) {
      setError('Please enter a valid budget amount.');
      return;
    }

    onUpdateBudget(category, amount);

    setBudgetInputs(prev => ({
      ...prev,
      [category]: ''
    }));

    setError('');
  };

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Budget Manager
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 2 }}>
        Manage categories and control your spending.
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Stack spacing={2}>
            <Typography variant="h6">
              Add New Category
            </Typography>

            <TextField
              label="Category Name"
              placeholder="Example: Shopping"
              value={newCategory}
              onChange={e => setNewCategory(e.target.value)}
              fullWidth
            />

            <Button
              variant="contained"
              onClick={handleAddCategory}
            >
              Add Category
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <Stack spacing={2}>
        {categories.map(category => {
          const spent = expenses
            .filter(expense => expense.category === category)
            .reduce((sum, expense) => sum + Number(expense.amount), 0);

          const budget = Number(budgets[category] || 0);
          const remaining = budget - spent;

          const progress = budget > 0
            ? Math.min((spent / budget) * 100, 100)
            : 0;

          return (
            <Card key={category}>
              <CardContent>
                <Stack spacing={2}>
                  <Typography variant="h6" fontWeight="bold">
                    {category}
                  </Typography>

                  <TextField
                    label="Budget Amount (CAD)"
                    type="number"
                    value={budgetInputs[category] ?? ''}
                    onChange={e =>
                      setBudgetInputs(prev => ({
                        ...prev,
                        [category]: e.target.value
                      }))
                    }
                    fullWidth
                  />

                  <Button
                    variant="outlined"
                    onClick={() => handleSaveBudget(category)}
                  >
                    Save Budget
                  </Button>

                  <Typography>
                    Budget: ${budget.toFixed(2)}
                  </Typography>

                  <Typography>
                    Spent: ${spent.toFixed(2)}
                  </Typography>

                  <LinearProgress
                    variant="determinate"
                    value={progress}
                    color={spent > budget ? 'error' : 'success'}
                    sx={{ height: 10, borderRadius: 5 }}
                  />

                  {budget === 0 ? (
                    <Typography color="text.secondary">
                      Please set a budget.
                    </Typography>
                  ) : (
                    <Typography
                      color={remaining < 0 ? 'error' : 'success.main'}
                    >
                      {remaining < 0
                        ? `Over budget by $${Math.abs(remaining).toFixed(2)}`
                        : `$${remaining.toFixed(2)} remaining`}
                    </Typography>
                  )}
                </Stack>
              </CardContent>
            </Card>
          );
        })}
      </Stack>
    </Box>
  );
}