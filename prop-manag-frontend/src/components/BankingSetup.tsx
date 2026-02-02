import React, { useState, useEffect } from 'react';
import { Typography, Box, Button, CircularProgress, Alert } from '@mui/material';

interface BankingSetupData {
  message: string;
  status: string;
}

const BankingSetup: React.FC = () => {
  const [bankingInfo, setBankingInfo] = useState<BankingSetupData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBankingInfo = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/banking-setup');
        if (!response.ok) {
          throw new Error('Failed to fetch banking setup info');
        }
        const data: BankingSetupData = await response.json();
        setBankingInfo(data);
      } catch (err) {
        setError('Error fetching banking setup information.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBankingInfo();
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
        Banking Setup
      </Typography>
      {bankingInfo ? (
        <>
          <Typography variant="body1">
            {bankingInfo.message}
          </Typography>
          <Typography variant="body2">
            Status: {bankingInfo.status}
          </Typography>
          <Button variant="contained" sx={{ mt: 2 }}>
            Connect Bank Account
          </Button>
        </>
      ) : (
        <Typography variant="body1">No banking setup information available.</Typography>
      )}
    </Box>
  );
};

export default BankingSetup;
