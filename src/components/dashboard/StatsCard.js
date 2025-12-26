import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';

const StatsCard = ({ title, value, icon, color }) => {
    return (
        <Card sx={{ height: '100%' }}>
            <CardContent>
                <Box display="flex" alignItems="center" mb={2}>
                    <Box sx={{ color: color, mr: 2 }}>
                        {icon}
                    </Box>
                    <Typography variant="h6">
                        {title}
                    </Typography>
                </Box>
                <Typography variant="h3" align="center">
                    {value}
                </Typography>
            </CardContent>
        </Card>
    );
};

export default StatsCard;