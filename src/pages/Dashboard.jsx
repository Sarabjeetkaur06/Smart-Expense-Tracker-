import { Box, Card, CardContent, Typography } from '@mui/material';

export default function Dashboard({ expenses = [] }) {
  const total = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount), 0
  );

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Dashboard
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Welcome to Smart Expense Tracker
      </Typography>

      <Card sx={{ bgcolor: '#1565c0', color: 'white', mb: 2 }}>
        <CardContent>
          <Typography variant="h6">
            Total Expenses
          </Typography>

          <Typography variant="h4">
            ${total.toFixed(2)}
          </Typography>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h6">
            Total Transactions
          </Typography>

          <Typography variant="h4">
            {expenses.length}
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}