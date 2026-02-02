import React, { useState, useEffect } from 'react';
import { Typography, Box, CircularProgress, Alert } from '@mui/material';

interface RentDetailsData {
  rentAmount: string;
  dueDate: string;
  lastPayment: string;
}

const RentDetails: React.FC = () => {
  const [rentDetails, setRentDetails] = useState<RentDetailsData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRentDetails = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/rent-details');
        if (!response.ok) {
          throw new Error('Failed to fetch rent details');
        }
        const data: RentDetailsData = await response.json();
        setRentDetails(data);
      } catch (err) {
        setError('Error fetching rent details.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchRentDetails();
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
        Rent Details
      </Typography>
      {rentDetails ? (
        <>
          <Typography variant="body1">
            Your current rent is ${rentDetails.rentAmount}, due on the {rentDetails.dueDate}.
          </Typography>
          <Typography variant="body2">
            Last payment received: {rentDetails.lastPayment}.
          </Typography>
        </>
      ) : (
        <Typography variant="body1">No rent details available.</Typography>
      )}
    </Box>
  );
};

export default RentDetails;
