import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Paper,
  List,
  ListItem,
  ListItemText,
  Button,
  Dialog,
  TextField,
  Stack,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from '@mui/material';
import { assistanceAPI } from '../api';

export const AssistancePage: React.FC = () => {
  const [requests, setRequests] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [formData, setFormData] = useState({
    serviceType: 'grocery',
    title: '',
    description: '',
    preferredDate: '',
    preferredTime: '',
    budget: '',
  });

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = async () => {
    try {
      const res = await assistanceAPI.getUserRequests();
      setRequests(res.data);
    } catch (err) {
      console.error('Error loading requests:', err);
    }
  };

  const handleCreateRequest = async () => {
    try {
      await assistanceAPI.create({
        ...formData,
        location: {
          latitude: 0,
          longitude: 0,
          address: 'Current Location',
        },
      });
      setOpenDialog(false);
      loadRequests();
    } catch (err) {
      console.error('Error creating request:', err);
    }
  };

  const handleCompleteRequest = async (requestId: string) => {
    try {
      await assistanceAPI.complete(requestId, {
        rating: 5,
        feedback: 'Great service!',
      });
      loadRequests();
    } catch (err) {
      console.error('Error completing request:', err);
    }
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ mb: 3, fontWeight: 'bold' }}>
          Assistance Requests
        </Typography>

        <Button
          variant="contained"
          onClick={() => setOpenDialog(true)}
          sx={{ mb: 3 }}
        >
          Create Request
        </Button>

        <Paper>
          {requests.length === 0 ? (
            <Box sx={{ p: 3, textAlign: 'center' }}>
              <Typography color="text.secondary">No assistance requests</Typography>
            </Box>
          ) : (
            <List>
              {requests.map((request: any) => (
                <ListItem
                  key={request._id}
                  sx={{
                    borderBottom: '1px solid #eee',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <Box sx={{ flex: 1 }}>
                    <ListItemText
                      primary={request.title}
                      secondary={`${request.description} - Status: ${request.status}`}
                    />
                  </Box>
                  {request.status === 'in_progress' && (
                    <Button
                      size="small"
                      variant="contained"
                      color="success"
                      onClick={() => handleCompleteRequest(request._id)}
                    >
                      Mark Complete
                    </Button>
                  )}
                </ListItem>
              ))}
            </List>
          )}
        </Paper>

        {/* Create Request Dialog */}
        <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
          <Box sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Create Assistance Request
            </Typography>
            <Stack spacing={2}>
              <FormControl fullWidth>
                <InputLabel>Service Type</InputLabel>
                <Select
                  value={formData.serviceType}
                  onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                  label="Service Type"
                >
                  <MenuItem value="grocery">Grocery</MenuItem>
                  <MenuItem value="medical">Medical</MenuItem>
                  <MenuItem value="household">Household</MenuItem>
                  <MenuItem value="tech_support">Tech Support</MenuItem>
                  <MenuItem value="other">Other</MenuItem>
                </Select>
              </FormControl>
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
              <TextField
                label="Preferred Date"
                type="date"
                value={formData.preferredDate}
                onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                fullWidth
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                label="Preferred Time"
                type="time"
                value={formData.preferredTime}
                onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                fullWidth
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                label="Budget (Optional)"
                type="number"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                fullWidth
              />
              <Stack direction="row" spacing={2}>
                <Button variant="outlined" onClick={() => setOpenDialog(false)}>
                  Cancel
                </Button>
                <Button variant="contained" onClick={handleCreateRequest}>
                  Create Request
                </Button>
              </Stack>
            </Stack>
          </Box>
        </Dialog>
      </Box>
    </Container>
  );
};
