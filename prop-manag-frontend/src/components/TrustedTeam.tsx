import React, { useState, useEffect } from 'react';
import { Typography, Box, List, ListItem, ListItemText, CircularProgress, Alert } from '@mui/material';

interface TeamMember {
  id: number;
  role: string;
  name: string;
  phone: string;
  email?: string;
  emergency?: string;
}

const TrustedTeam: React.FC = () => {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/trusted-team');
        if (!response.ok) {
          throw new Error('Failed to fetch trusted team');
        }
        const data: TeamMember[] = await response.json();
        setTeam(data);
      } catch (err) {
        setError('Error fetching trusted team.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTeam();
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
        Trusted Team & Contacts
      </Typography>
      {team.length > 0 ? (
        <List>
          {team.map((member) => (
            <ListItem key={member.id}>
              <ListItemText
                primary={`${member.role}: ${member.name}`}
                secondary={
                  <>
                    Phone: {member.phone}
                    {member.email && `, Email: ${member.email}`}
                    {member.emergency && `, Emergency: ${member.emergency}`}
                  </>
                }
              />
            </ListItem>
          ))}
        </List>
      ) : (
        <Typography variant="body1">No trusted team contacts available.</Typography>
      )}
    </Box>
  );
};

export default TrustedTeam;
