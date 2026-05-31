import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Grid,
  Paper,
  Card,
  CardContent,
  Typography,
  Button,
  Dialog,
  TextField,
  Stack,
  Alert,
} from '@mui/material';
import {
  LocalPharmacy,
  Emergency,
  Videocam,
  PersonAdd,
  MenuBook,
} from '@mui/icons-material';
import { medicineAPI, emergencyAPI, assistanceAPI, guideAPI } from '../api';

export const DashboardPage: React.FC = () => {
  const [medicines, setMedicines] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [requests, setRequests] = useState([]);
  const [guides, setGuides] = useState([]);

  const [openMedicineDialog, setOpenMedicineDialog] = useState(false);
  const [openEmergencyDialog, setOpenEmergencyDialog] = useState(false);
  const [openAssistanceDialog, setOpenAssistanceDialog] = useState(false);

  const [medicineForm, setMedicineForm] = useState({
    medicineName: '',
    dosage: '',
    frequency: 'twice',
    scheduleTime: ['08:00', '20:00'],
    description: '',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [medRes, alertRes, reqRes, guideRes] = await Promise.all([
        medicineAPI.getAll(),
        emergencyAPI.getUserAlerts(),
        assistanceAPI.getUserRequests(),
        guideAPI.getAll(),
      ]);
      setMedicines(medRes.data);
      setAlerts(alertRes.data);
      setRequests(reqRes.data);
      setGuides(guideRes.data);
    } catch (err) {
      console.error('Error loading data:', err);
    }
  };

  const handleAddMedicine = async () => {
    try {
      await medicineAPI.create(medicineForm);
      setOpenMedicineDialog(false);
      loadData();
    } catch (err) {
      console.error('Error adding medicine:', err);
    }
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ mb: 4, fontWeight: 'bold' }}>
          Dashboard
        </Typography>

        <Grid container spacing={3} sx={{ mb: 4 }}>
          {/* Quick Stats */}
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <LocalPharmacy sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
                <Typography variant="h6">{medicines.length}</Typography>
                <Typography variant="body2" color="text.secondary">
                  Medicine Reminders
                </Typography>
                <Button
                  size="small"
                  variant="contained"
                  onClick={() => setOpenMedicineDialog(true)}
                  sx={{ mt: 2 }}
                >
                  Add
                </Button>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Emergency sx={{ fontSize: 40, color: 'error.main', mb: 1 }} />
                <Typography variant="h6">{alerts.length}</Typography>
                <Typography variant="body2" color="text.secondary">
                  Emergency Alerts
                </Typography>
                <Button
                  size="small"
                  variant="contained"
                  color="error"
                  onClick={() => setOpenEmergencyDialog(true)}
                  sx={{ mt: 2 }}
                >
                  Create
                </Button>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <PersonAdd sx={{ fontSize: 40, color: 'warning.main', mb: 1 }} />
                <Typography variant="h6">{requests.length}</Typography>
                <Typography variant="body2" color="text.secondary">
                  Assistance Requests
                </Typography>
                <Button
                  size="small"
                  variant="contained"
                  color="warning"
                  onClick={() => setOpenAssistanceDialog(true)}
                  sx={{ mt: 2 }}
                >
                  Request
                </Button>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <MenuBook sx={{ fontSize: 40, color: 'success.main', mb: 1 }} />
                <Typography variant="h6">{guides.length}</Typography>
                <Typography variant="body2" color="text.secondary">
                  Helpful Guides
                </Typography>
                <Button size="small" variant="contained" color="success" sx={{ mt: 2 }}>
                  View
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Recent Medicines */}
        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            Recent Medicine Reminders
          </Typography>
          {medicines.length === 0 ? (
            <Typography color="text.secondary">No medicines added yet</Typography>
          ) : (
            medicines.map((med: any) => (
              <Box key={med._id} sx={{ py: 1, borderBottom: '1px solid #eee' }}>
                <Typography variant="body1">
                  <strong>{med.medicineName}</strong> - {med.dosage}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {med.frequency} daily at {med.scheduleTime.join(', ')}
                </Typography>
              </Box>
            ))
          )}
        </Paper>

        {/* Add Medicine Dialog */}
        <Dialog open={openMedicineDialog} onClose={() => setOpenMedicineDialog(false)} maxWidth="sm" fullWidth>
          <Box sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Add Medicine Reminder
            </Typography>
            <Stack spacing={2}>
              <TextField
                label="Medicine Name"
                value={medicineForm.medicineName}
                onChange={(e) => setMedicineForm({ ...medicineForm, medicineName: e.target.value })}
                fullWidth
              />
              <TextField
                label="Dosage (e.g., 1 tablet)"
                value={medicineForm.dosage}
                onChange={(e) => setMedicineForm({ ...medicineForm, dosage: e.target.value })}
                fullWidth
              />
              <TextField
                label="Description"
                value={medicineForm.description}
                onChange={(e) => setMedicineForm({ ...medicineForm, description: e.target.value })}
                fullWidth
                multiline
                rows={2}
              />
              <Stack direction="row" spacing={2}>
                <Button variant="outlined" onClick={() => setOpenMedicineDialog(false)}>
                  Cancel
                </Button>
                <Button variant="contained" onClick={handleAddMedicine}>
                  Add Medicine
                </Button>
              </Stack>
            </Stack>
          </Box>
        </Dialog>
      </Box>
    </Container>
  );
};
