import React, { useState, useEffect } from 'react';
import { Typography, Box, List, ListItem, ListItemText, CircularProgress, Alert } from '@mui/material';

interface Emergency {
  id: number;
  issue: string;
  status: string;
  reported: string;
  resolved: string;
}

const PastEmergencies: React.FC = () => {
  const [emergencies, setEmergencies] = useState<Emergency[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEmergencies = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/emergencies');
        if (!response.ok) {
          throw new Error('Failed to fetch emergencies');
        }
        const data: Emergency[] = await response.json();
        setEmergencies(data);
      } catch (err) {
        setError('Error fetching past emergencies.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchEmergencies();
  }, []);

  if (loading) {
    return <CircularProgress />;
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        Past Emergencies
      </Typography>
      {emergencies.length > 0 ? (
        <List>
          {emergencies.map((emergency) => (
            <ListItem key={emergency.id}>
              <ListItemText
                primary={`${emergency.issue} (${emergency.status})`}
                secondary={`Reported: ${emergency.reported} - Resolved: ${emergency.resolved}`}
              />
            </ListItem>
          ))}
        </List>
      ) : (
        <Typography variant="body1">No past emergencies recorded.</Typography>
      )}
    </Box>
  );
};

export default PastEmergencies;
