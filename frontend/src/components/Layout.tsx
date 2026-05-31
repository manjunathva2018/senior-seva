import React from 'react';
import { Box, AppBar, Toolbar, Typography, Button, Badge, Avatar, Menu, MenuItem } from '@mui/material';
import { Notifications, Logout } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Box>
      <AppBar position="static">
        <Toolbar>
          <Typography
            variant="h6"
            sx={{ flexGrow: 1, cursor: 'pointer', fontWeight: 'bold' }}
            onClick={() => navigate('/dashboard')}
          >
            Elderly Support Platform
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, mr: 2 }}>
            <Button color="inherit" onClick={() => navigate('/dashboard')}>
              Dashboard
            </Button>
            <Button color="inherit" onClick={() => navigate('/medicine')}>
              Medicines
            </Button>
            <Button color="inherit" onClick={() => navigate('/emergency')}>
              Emergency
            </Button>
            <Button color="inherit" onClick={() => navigate('/assistance')}>
              Assistance
            </Button>
            <Button color="inherit" onClick={() => navigate('/guides')}>
              Guides
            </Button>
          </Box>

          <Badge badgeContent={4} color="error">
            <Button color="inherit">
              <Notifications />
            </Button>
          </Badge>

          <Button color="inherit" onClick={handleMenuOpen}>
            <Avatar sx={{ width: 32, height: 32, ml: 1 }}>{user?.name?.charAt(0)}</Avatar>
          </Button>

          <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
            <MenuItem onClick={() => { navigate('/profile'); handleMenuClose(); }}>Profile</MenuItem>
            <MenuItem onClick={() => { navigate('/settings'); handleMenuClose(); }}>Settings</MenuItem>
            <MenuItem onClick={handleLogout}>
              <Logout sx={{ mr: 1 }} />
              Logout
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5' }}>
        {children}
      </Box>
    </Box>
  );
};
