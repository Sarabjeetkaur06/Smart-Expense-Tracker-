import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Stack,
  Alert,
  Chip
} from '@mui/material';

export default function ExpenseDetails({ expenses = [] }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const expense = expenses.find(
    item => String(item.id) === id
  );

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Expense Details
      </Typography>

      {!expense ? (
        <Alert severity="error">
          Expense not found.
        </Alert>
      ) : (
        <Card>
          <CardContent>
            <Stack spacing={2}>
              <Typography color="text.secondary">
                Description
              </Typography>

              <Typography variant="h6">
                {expense.description}
              </Typography>

              <Typography color="text.secondary">
                Category
              </Typography>

              <Chip label={expense.category} />

              <Typography color="text.secondary">
                Amount
              </Typography>

              <Typography variant="h4" color="primary">
                ${Number(expense.amount).toFixed(2)} CAD
              </Typography>
            </Stack>
          </CardContent>
        </Card>
      )}

      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 3 }}
        onClick={() => navigate('/history')}
      >
        Back to History
      </Button>
    </Box>
  );
}