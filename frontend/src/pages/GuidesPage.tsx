import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Paper,
  Card,
  CardContent,
  Typography,
  Chip,
  TextField,
  Stack,
  Button,
} from '@mui/material';
import { guideAPI } from '../api';

export const GuidesPage: React.FC = () => {
  const [guides, setGuides] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    loadGuides();
  }, [selectedCategory]);

  const loadGuides = async () => {
    try {
      const res = await guideAPI.getAll(selectedCategory);
      setGuides(res.data);
    } catch (err) {
      console.error('Error loading guides:', err);
    }
  };

  const categories = [
    { id: 'pension', label: 'Pension & Benefits' },
    { id: 'health', label: 'Health' },
    { id: 'benefits', label: 'Government Benefits' },
    { id: 'legal', label: 'Legal' },
    { id: 'technology', label: 'Technology' },
  ];

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ mb: 3, fontWeight: 'bold' }}>
          Helpful Guides
        </Typography>

        {/* Category Filter */}
        <Box sx={{ mb: 3, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Chip
            label="All"
            onClick={() => setSelectedCategory('')}
            color={selectedCategory === '' ? 'primary' : 'default'}
            variant={selectedCategory === '' ? 'filled' : 'outlined'}
          />
          {categories.map((cat) => (
            <Chip
              key={cat.id}
              label={cat.label}
              onClick={() => setSelectedCategory(cat.id)}
              color={selectedCategory === cat.id ? 'primary' : 'default'}
              variant={selectedCategory === cat.id ? 'filled' : 'outlined'}
            />
          ))}
        </Box>

        {/* Guides List */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}>
          {guides.map((guide: any) => (
            <Card key={guide._id}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="h6" component="div">
                    {guide.title}
                  </Typography>
                  <Chip label={guide.category} size="small" color="primary" variant="outlined" />
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {guide.content.substring(0, 100)}...
                </Typography>
                {guide.steps && (
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" sx={{ fontWeight: 'bold', mb: 1 }}>
                      Steps:
                    </Typography>
                    <ol style={{ margin: 0, paddingLeft: 20 }}>
                      {guide.steps.slice(0, 3).map((step: string, idx: number) => (
                        <li key={idx}>
                          <Typography variant="body2">{step}</Typography>
                        </li>
                      ))}
                    </ol>
                  </Box>
                )}
                {guide.links && guide.links.length > 0 && (
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 'bold', mb: 1 }}>
                      Useful Links:
                    </Typography>
                    {guide.links.map((link: any, idx: number) => (
                      <Box key={idx}>
                        <Button
                          href={link.url}
                          target="_blank"
                          size="small"
                          color="primary"
                        >
                          {link.title}
                        </Button>
                      </Box>
                    ))}
                  </Box>
                )}
              </CardContent>
            </Card>
          ))}
        </Box>

        {guides.length === 0 && (
          <Paper sx={{ p: 3, textAlign: 'center' }}>
            <Typography color="text.secondary">No guides found</Typography>
          </Paper>
        )}
      </Box>
    </Container>
  );
};
