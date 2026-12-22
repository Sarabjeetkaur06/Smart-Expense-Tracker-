import { useNavigate } from 'react-router-dom';

import {
  Box,
  Typography,
  Card,
  CardContent,
  IconButton,
  Stack,
  Chip,
  Alert,
  Button
} from '@mui/material';

import DeleteIcon from '@mui/icons-material/Delete';

export default function ExpenseHistory({
  expenses = [],
  onDeleteExpense
}) {
  const navigate = useNavigate();

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Expense History
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        View and manage your transactions
      </Typography>

      {expenses.length === 0 ? (
        <Alert severity="info">
          No expenses recorded yet.
        </Alert>
      ) : (
        <Stack spacing={2}>
          {expenses.map(expense => (
            <Card key={expense.id}>
              <CardContent>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Box>
                    <Typography fontWeight="bold">
                      {expense.description}
                    </Typography>

                    <Chip
                      label={expense.category}
                      size="small"
                      sx={{ mt: 1 }}
                    />

                    <Typography
                      color="primary"
                      variant="h6"
                      sx={{ mt: 1 }}
                    >
                      ${Number(expense.amount).toFixed(2)}
                    </Typography>
                  </Box>

                  <IconButton
                    color="error"
                    aria-label="Delete expense"
                    onClick={() => onDeleteExpense(expense.id)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Stack>

                <Button
                  variant="outlined"
                  fullWidth
                  sx={{ mt: 2 }}
                  onClick={() =>
                    navigate(`/history/${expense.id}`)
                  }
                >
                  View Details
                </Button>

              </CardContent>
            </Card>
          ))}
        </Stack>
      )}
    </Box>
  );
}