import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  CircularProgress,
  Button,
  Checkbox,
  Divider
} from '@mui/material';
import {
  MenuBook as BookIcon,
  CheckCircle as CompletedIcon,
  BookmarkAdd as WishlistIcon,
  TrendingUp as StatsIcon,
  Add as AddIcon
} from '@mui/icons-material';
import { bookService } from '../services/bookService';
import { authService } from '../services/authService';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../components/common/Navbar';

const Dashboard = () => {
  const [stats, setStats] = useState({
    total: 0,
    reading: 0,
    completed: 0,
    wishlist: 0
  });
  const [loading, setLoading] = useState(true);
  const [readingChecked, setReadingChecked] = useState(false);
  const [completedChecked, setCompletedChecked] = useState(false);
  const [wishlistChecked, setWishlistChecked] = useState(false);
  const navigate = useNavigate();
  const currentUser = authService.getCurrentUser();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await bookService.getStats();
      
      if (response.data) {
        setStats(response.data);
      
        setReadingChecked(response.data.reading > 0);
        setCompletedChecked(response.data.completed > 0);
        setWishlistChecked(response.data.wishlist > 0);
      }
    } catch (error) {
      console.error('Error fetching dashboard:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Books',
      value: stats?.total || 0,
      icon: <BookIcon fontSize="large" />,
      color: '#1976d2'
    },
    {
      title: 'Reading',
      value: stats?.reading || 0,
      icon: <StatsIcon fontSize="large" />,
      color: '#2e7d32'
    },
    {
      title: 'Completed',
      value: stats?.completed || 0,
      icon: <CompletedIcon fontSize="large" />,
      color: '#ed6c02'
    },
    {
      title: 'Wishlist',
      value: stats?.wishlist || 0,
      icon: <WishlistIcon fontSize="large" />,
      color: '#9c27b0'
    }
  ];

  if (loading) {
    return (
      <>
        <Navbar />
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
          <CircularProgress />
        </Box>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <Container maxWidth="lg" sx={{ mt: 4, mb: 6 }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
            Dashboard Overview
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Welcome back, {currentUser?.email || 'User'}
          </Typography>
        </Box>

        {/* Empty State for Database */}
        {stats.total === 0 ? (
          <Paper sx={{ p: 6, textAlign: 'center', borderRadius: 3, mb: 4 }}>
            <BookIcon sx={{ fontSize: 60, color: '#bdbdbd', mb: 3 }} />
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              Database is Empty
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 4 }}>
              No books found in your database. Add your first book to get started!
            </Typography>
            <Button 
              variant="contained" 
              startIcon={<AddIcon />}
              onClick={() => navigate('/books')}
              sx={{ mt: 2 }}
            >
              Go to Books
            </Button>
          </Paper>
        ) : (
          <>
            {/* Stats Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
              {statCards.map((card, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <Card sx={{ height: '100%' }}>
                    <CardContent>
                      <Box display="flex" alignItems="center" mb={2}>
                        <Box sx={{ color: card.color, mr: 2 }}>
                          {card.icon}
                        </Box>
                        <Typography variant="h6">
                          {card.title}
                        </Typography>
                      </Box>
                      <Typography variant="h3" align="center">
                        {card.value}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {/* Reading Status Section */}
            <Paper sx={{ p: 3, mb: 4, borderRadius: 2 }}>
              <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
                Reading Status
              </Typography>
              
              <Box sx={{ mb: 3 }}>
                <Box display="flex" alignItems="center" mb={2}>
                  <Checkbox 
                    checked={readingChecked}
                    onChange={(e) => setReadingChecked(e.target.checked)}
                    sx={{ mr: 2 }}
                  />
                  <Typography variant="h6">
                    Reading ({stats.reading})
                  </Typography>
                </Box>
                
                <Box display="flex" alignItems="center" mb={2}>
                  <Checkbox 
                    checked={completedChecked}
                    onChange={(e) => setCompletedChecked(e.target.checked)}
                    sx={{ mr: 2 }}
                  />
                  <Typography variant="h6">
                    Completed ({stats.completed})
                  </Typography>
                </Box>
                
                <Box display="flex" alignItems="center">
                  <Checkbox 
                    checked={wishlistChecked}
                    onChange={(e) => setWishlistChecked(e.target.checked)}
                    sx={{ mr: 2 }}
                  />
                  <Typography variant="h6">
                    Wishlist ({stats.wishlist})
                  </Typography>
                </Box>
              </Box>

              <Divider sx={{ my: 3 }} />

              {/* Book Library Section */}
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                  Book Library
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                  Total books in your collection: {stats.total}
                </Typography>
                
                <Box display="flex" gap={2}>
                  <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => navigate('/books')}
                  >
                    Add New Book
                  </Button>
                  <Button
                    variant="outlined"
                    onClick={() => navigate('/books')}
                  >
                    View All Books
                  </Button>
                </Box>
              </Box>
            </Paper>
          </>
        )}
      </Container>
    </>
  );
};

export default Dashboard;