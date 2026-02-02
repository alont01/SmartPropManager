import React, { useState, useEffect } from 'react';
import { Typography, Box, CircularProgress, Alert, List, ListItem, ListItemText } from '@mui/material';

interface HouseDetailsData {
  address: string;
  type: string;
  beds: number;
  baths: number;
  amenities: string[];
}

const HouseDetails: React.FC = () => {
  const [houseDetails, setHouseDetails] = useState<HouseDetailsData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchHouseDetails = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/house-details');
        if (!response.ok) {
          throw new Error('Failed to fetch house details');
        }
        const data: HouseDetailsData = await response.json();
        setHouseDetails(data);
      } catch (err) {
        setError('Error fetching house details.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchHouseDetails();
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
        House Details
      </Typography>
      {houseDetails ? (
        <>
          <Typography variant="body1">
            Address: {houseDetails.address}
          </Typography>
          <Typography variant="body1">
            Type: {houseDetails.type}, {houseDetails.beds} Beds, {houseDetails.baths} Baths
          </Typography>
          <Typography variant="body1">
            Amenities:
            <List dense>
              {houseDetails.amenities.map((amenity, index) => (
                <ListItem key={index}>
                  <ListItemText primary={`- ${amenity}`} />
                </ListItem>
              ))}
            </List>
          </Typography>
        </>
      ) : (
        <Typography variant="body1">No house details available.</Typography>
      )}
    </Box>
  );
};

export default HouseDetails;
