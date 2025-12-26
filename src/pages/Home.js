import React from 'react';
import { Container, Typography, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';
import Navbar from '../components/common/Navbar';

const Home = () => {
    return (
        <>
            <Navbar />
            <Container maxWidth="md" sx={{ mt: 8, textAlign: 'center' }}>
                <Typography variant="h2" gutterBottom>
                    Welcome to Book Library Manager 📚
                </Typography>
                <Typography variant="h5" color="text.secondary" paragraph>
                    Your personal book collection organizer
                </Typography>
                
                <Box sx={{ mt: 6 }}>
                    <Button 
                        variant="contained" 
                        size="large" 
                        component={Link} 
                        to="/login"
                        sx={{ mr: 2 }}
                    >
                        Login
                    </Button>
                    <Button 
                        variant="outlined" 
                        size="large" 
                        component={Link} 
                        to="/signup"
                    >
                        Sign Up
                    </Button>
                </Box>
                
                <Box sx={{ mt: 8, p: 4, bgcolor: '#f5f5f5', borderRadius: 2 }}>
                    <Typography variant="h6" gutterBottom>
                        Features:
                    </Typography>
                    <Typography>
                        • Track books you're reading<br/>
                        • Organize by genres<br/>
                        • Set reading goals<br/>
                        • Get reading statistics<br/>
                        • Email notifications
                    </Typography>
                </Box>
            </Container>
        </>
    );
};

export default Home;