import { useState, useEffect } from 'react';

import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
  useLocation
} from 'react-router-dom';

import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Container,
  BottomNavigation,
  BottomNavigationAction,
  Paper,
  ThemeProvider,
  createTheme,
  CssBaseline
} from '@mui/material';

import HomeIcon from '@mui/icons-material/Home';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import CurrencyExchangeIcon from '@mui/icons-material/CurrencyExchange';

import Dashboard from './pages/Dashboard';
import AddExpense from './pages/AddExpense';
import ExpenseHistory from './pages/ExpenseHistory';
import BudgetManager from './pages/BudgetManager';
import CurrencyConverter from './pages/CurrencyConverter';
import ExpenseDetails from './pages/ExpenseDetails';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1565c0'
    },
    secondary: {
      main: '#00897b'
    },
    background: {
      default: '#f4f6f8'
    }
  },
  shape: {
    borderRadius: 12
  }
});

function ExpenseTracker() {
  const navigate = useNavigate();
  const location = useLocation();

  const [expenses, setExpenses] = useState(() =>
    JSON.parse(localStorage.getItem('expenses') || '[]')
  );

  const [categories, setCategories] = useState(() =>
    JSON.parse(
      localStorage.getItem('categories') ||
      '["Food","Transportation","Housing","Entertainment"]'
    )
  );

  const [budgets, setBudgets] = useState(() =>
    JSON.parse(localStorage.getItem('budgets') || '{}')
  );

  useEffect(() => {
    localStorage.setItem(
      'expenses',
      JSON.stringify(expenses)
    );

    localStorage.setItem(
      'categories',
      JSON.stringify(categories)
    );

    localStorage.setItem(
      'budgets',
      JSON.stringify(budgets)
    );
  }, [expenses, categories, budgets]);

  const handleAddExpense = (newExpense) => {
    setExpenses(prev => [...prev, newExpense]);
  };

  const handleDeleteExpense = (id) => {
    setExpenses(prev =>
      prev.filter(expense => expense.id !== id)
    );
  };

  const handleAddCategory = (newCategory) => {
    setCategories(prev => [...prev, newCategory]);
  };

  const handleUpdateBudget = (category, amount) => {
    setBudgets(prev => ({
      ...prev,
      [category]: amount
    }));
  };

  return (
    <Box sx={{ minHeight: '100vh', pb: 10 }}>

      <AppBar position="sticky">
        <Toolbar>
          <Typography variant="h6" fontWeight="bold">
            Smart Expense Tracker
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="sm" disableGutters>
        <Routes>

          <Route
            path="/"
            element={
              <Dashboard expenses={expenses} />
            }
          />

          <Route
            path="/add"
            element={
              <AddExpense
                categories={categories}
                onAddExpense={handleAddExpense}
              />
            }
          />

          <Route
            path="/history"
            element={
              <ExpenseHistory
                expenses={expenses}
                onDeleteExpense={handleDeleteExpense}
              />
            }
          />

          <Route
            path="/budget"
            element={
              <BudgetManager
                categories={categories}
                expenses={expenses}
                budgets={budgets}
                onAddCategory={handleAddCategory}
                onUpdateBudget={handleUpdateBudget}
              />
            }
          />

          <Route
            path="/currency"
            element={<CurrencyConverter />}
          />
          <Route
  path="/history/:id"
  element={<ExpenseDetails expenses={expenses} />}
/>

        </Routes>
      </Container>

      <Paper
        elevation={4}
        sx={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 1000
        }}
      >
        <BottomNavigation
          showLabels
          value={location.pathname}
          onChange={(event, newValue) =>
            navigate(newValue)
          }
          sx={{
            '& .MuiBottomNavigationAction-root': {
              minWidth: 0,
              px: 0.5
            },
            '& .MuiBottomNavigationAction-label': {
              fontSize: '0.7rem'
            }
          }}
        >
          <BottomNavigationAction
            label="Home"
            value="/"
            icon={<HomeIcon />}
          />

          <BottomNavigationAction
            label="Add"
            value="/add"
            icon={<AddCircleIcon />}
          />

          <BottomNavigationAction
            label="History"
            value="/history"
            icon={<ReceiptLongIcon />}
          />

          <BottomNavigationAction
            label="Budget"
            value="/budget"
            icon={<AccountBalanceWalletIcon />}
          />

          <BottomNavigationAction
            label="Currency"
            value="/currency"
            icon={<CurrencyExchangeIcon />}
          />
        </BottomNavigation>
      </Paper>

    </Box>
  );
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <BrowserRouter>
        <ExpenseTracker />
      </BrowserRouter>

    </ThemeProvider>
  );
}