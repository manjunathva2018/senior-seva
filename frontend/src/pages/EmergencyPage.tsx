import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Paper,
  List,
  ListItem,
  ListItemText,
  Button,
  Chip,
  Dialog,
  TextField,
  Stack,
  Typography,
} from '@mui/material';
import { emergencyAPI } from '../api';

export const EmergencyPage: React.FC = () => {
  const [alerts, setAlerts] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    severity: 'high',
  });

  useEffect(() => {
    loadAlerts();
  }, []);

  const loadAlerts = async () => {
    try {
      const res = await emergencyAPI.getUserAlerts();
      setAlerts(res.data);
    } catch (err) {
      console.error('Error loading alerts:', err);
    }
  };

  const handleCreateAlert = async () => {
    try {
      // Get user's current location
      navigator.geolocation.getCurrentPosition(async (position) => {
        await emergencyAPI.create({
          ...formData,
          location: {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            address: 'Current Location',
          },
        });
        setOpenDialog(false);
        loadAlerts();
      });
    } catch (err) {
      console.error('Error creating alert:', err);
    }
  };

  const handleAcknowledge = async (alertId: string) => {
    try {
      await emergencyAPI.acknowledge(alertId);
      loadAlerts();
    } catch (err) {
      console.error('Error acknowledging alert:', err);
    }
  };

  const handleResolve = async (alertId: string) => {
    try {
      await emergencyAPI.resolve(alertId);
      loadAlerts();
    } catch (err) {
      console.error('Error resolving alert:', err);
    }
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ mb: 3, fontWeight: 'bold' }}>
          Emergency Alerts
        </Typography>

        <Button
          variant="contained"
          color="error"
          onClick={() => setOpenDialog(true)}
          sx={{ mb: 3 }}
        >
          Create Emergency Alert
        </Button>

        <Paper>
          {alerts.length === 0 ? (
            <Box sx={{ p: 3, textAlign: 'center' }}>
              <Typography color="text.secondary">No emergency alerts</Typography>
            </Box>
          ) : (
            <List>
              {alerts.map((alert: any) => (
                <ListItem
                  key={alert._id}
                  sx={{
                    borderBottom: '1px solid #eee',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <Box sx={{ flex: 1 }}>
                    <ListItemText
                      primary={alert.title}
                      secondary={`${alert.description} - ${alert.respondents.length} respondents`}
                    />
                    <Box sx={{ mt: 1 }}>
                      <Chip
                        label={alert.status}
                        color={alert.status === 'resolved' ? 'success' : 'warning'}
                        size="small"
                        sx={{ mr: 1 }}
                      />
                      <Chip
                        label={alert.severity}
                        color={alert.severity === 'critical' ? 'error' : 'warning'}
                        size="small"
                      />
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    {alert.status === 'open' && (
                      <>
                        <Button
                          size="small"
                          variant="outlined"
                          onClick={() => handleAcknowledge(alert._id)}
                        >
                          Acknowledge
                        </Button>
                        <Button
                          size="small"
                          variant="contained"
                          color="success"
                          onClick={() => handleResolve(alert._id)}
                        >
                          Resolve
                        </Button>
                      </>
                    )}
                  </Box>
                </ListItem>
              ))}
            </List>
          )}
        </Paper>

        {/* Create Alert Dialog */}
        <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
          <Box sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Create Emergency Alert
            </Typography>
            <Stack spacing={2}>
              <TextField
                label="Title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                fullWidth
              />
              <TextField
                label="Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                fullWidth
                multiline
                rows={3}
              />
              <Stack direction="row" spacing={2}>
                <Button variant="outlined" onClick={() => setOpenDialog(false)}>
                  Cancel
                </Button>
                <Button variant="contained" color="error" onClick={handleCreateAlert}>
                  Create Alert
                </Button>
              </Stack>
            </Stack>
          </Box>
        </Dialog>
      </Box>
    </Container>
  );
};
