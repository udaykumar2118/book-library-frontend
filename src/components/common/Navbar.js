import React, { useState } from 'react';
import { 
    AppBar, 
    Toolbar, 
    Typography, 
    Button, 
    IconButton,
    Avatar,
    Menu,
    MenuItem
} from '@mui/material';
import {
    Dashboard as DashboardIcon,
    MenuBook as BookIcon,
    Person as PersonIcon,
    Logout as LogoutIcon
} from '@mui/icons-material';
import { authService } from '../../services/authService';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
    const [anchorEl, setAnchorEl] = useState(null);
    const navigate = useNavigate();
    const currentUser = authService.getCurrentUser();

    const handleMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        authService.logout();
    };

    return (
        <AppBar position="static">
            <Toolbar>
                <Typography variant="h6" sx={{ flexGrow: 1 }}>
                    📚 Book Library
                </Typography>
                
                {currentUser && (
                    <>
                        <Button color="inherit" onClick={() => navigate('/dashboard')}>
                            <DashboardIcon sx={{ mr: 1 }} /> Dashboard
                        </Button>
                        <Button color="inherit" onClick={() => navigate('/books')}>
                            <BookIcon sx={{ mr: 1 }} /> Books
                        </Button>
                        
                        <IconButton onClick={handleMenuOpen} sx={{ ml: 2 }}>
                            <Avatar>
                                {currentUser.email.charAt(0).toUpperCase()}
                            </Avatar>
                        </IconButton>
                        <Menu
                            anchorEl={anchorEl}
                            open={Boolean(anchorEl)}
                            onClose={handleMenuClose}
                        >
                            <MenuItem disabled>
                                <PersonIcon sx={{ mr: 1 }} />
                                {currentUser.email}
                            </MenuItem>
                            <MenuItem onClick={handleLogout}>
                                <LogoutIcon sx={{ mr: 1 }} />
                                Logout
                            </MenuItem>
                        </Menu>
                    </>
                )}
            </Toolbar>
        </AppBar>
    );
};

export default Navbar;