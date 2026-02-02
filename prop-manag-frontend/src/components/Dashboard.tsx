import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  CssBaseline,
} from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import WarningIcon from '@mui/icons-material/Warning';
import PeopleIcon from '@mui/icons-material/People';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import { useAuth } from '../context/AuthContext';

import RentDetails from './RentDetails';
import HouseDetails from './HouseDetails';
import PastEmergencies from './PastEmergencies';
import TrustedTeam from './TrustedTeam';
import BankingSetup from './BankingSetup';

const drawerWidth = 240;

const Dashboard: React.FC = () => {
  const { logout } = useAuth();
  const [selectedItem, setSelectedItem] = useState('Home');

  const renderContent = () => {
    switch (selectedItem) {
      case 'Rent Details':
        return <RentDetails />;
      case 'House Details':
        return <HouseDetails />;
      case 'Past Emergencies':
        return <PastEmergencies />;
      case 'Trusted Team':
        return <TrustedTeam />;
      case 'Banking Setup':
        return <BankingSetup />;
      default:
        return (
          <Box sx={{ p: 3 }}>
            <Typography variant="h4" gutterBottom>
              Welcome to your Property Management Portal!
            </Typography>
            <Typography variant="body1">
              Use the navigation on the left to explore your property details.
            </Typography>
          </Box>
        );
    }
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
      >
        <Toolbar>
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
            Property Management Portal
          </Typography>
          <Button color="inherit" onClick={logout}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: 'border-box',
          },
        }}
      >
        <Toolbar /> {/* Keeps content below app bar */}
        <Box sx={{ overflow: 'auto' }}>
          <List>
            <ListItem button onClick={() => setSelectedItem('Home')}>
              <ListItemIcon>
                <HomeIcon />
              </ListItemIcon>
              <ListItemText primary="Home" />
            </ListItem>
            <ListItem button onClick={() => setSelectedItem('Rent Details')}>
              <ListItemIcon>
                <AttachMoneyIcon />
              </ListItemIcon>
              <ListItemText primary="Rent Details" />
            </ListItem>
            <ListItem button onClick={() => setSelectedItem('House Details')}>
              <ListItemIcon>
                <HomeIcon />
              </ListItemIcon>
              <ListItemText primary="House Details" />
            </ListItem>
            <ListItem button onClick={() => setSelectedItem('Past Emergencies')}>
              <ListItemIcon>
                <WarningIcon />
              </ListItemIcon>
              <ListItemText primary="Past Emergencies" />
            </ListItem>
            <ListItem button onClick={() => setSelectedItem('Trusted Team')}>
              <ListItemIcon>
                <PeopleIcon />
              </ListItemIcon>
              <ListItemText primary="Trusted Team" />
            </ListItem>
            <ListItem button onClick={() => setSelectedItem('Banking Setup')}>
              <ListItemIcon>
                <AccountBalanceIcon />
              </ListItemIcon>
              <ListItemText primary="Banking Setup" />
            </ListItem>
          </List>
        </Box>
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar /> {/* Ensures content starts below AppBar */}
        {renderContent()}
      </Box>
    </Box>
  );
};

export default Dashboard;
