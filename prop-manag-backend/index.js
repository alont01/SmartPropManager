const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Mock login endpoint
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  // Simple mock authentication
  if (username === 'user' && password === 'password') {
    res.status(200).json({ message: 'Login successful', token: 'mock-token' });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

app.get('/', (req, res) => {
  res.send('Property Management Portal Backend');
});

app.get('/api/rent-details', (req, res) => {
  res.status(200).json({
    rentAmount: '1,500.00',
    dueDate: '1st of every month',
    lastPayment: 'January 25, 2026',
  });
});

app.get('/api/house-details', (req, res) => {
  res.status(200).json({
    address: '123 Main St, Anytown, USA 12345',
    type: 'Apartment',
    beds: 2,
    baths: 2,
    amenities: ['In-unit laundry', 'Balcony', 'Gym access'],
  });
});

app.get('/api/emergencies', (req, res) => {
  res.status(200).json([
    { id: 1, issue: 'Leaky Faucet in Bathroom', status: 'Resolved', reported: 'Jan 10, 2026', resolved: 'Jan 12, 2026' },
    { id: 2, issue: 'Power Outage', status: 'Resolved', reported: 'Dec 5, 2025', resolved: 'Dec 5, 2025' },
  ]);
});

app.get('/api/trusted-team', (req, res) => {
  res.status(200).json([
    { id: 1, role: 'Property Manager', name: 'Jane Doe', phone: '(555) 123-4567', email: 'jane.doe@example.com' },
    { id: 2, role: 'Plumber', name: 'Plumb-It Services', phone: '(555) 987-6543', emergency: '(555) 111-2222' },
    { id: 3, role: 'Electrician', name: 'Sparky\'s Electrical', phone: '(555) 234-5678', emergency: '(555) 333-4444' },
  ]);
});

app.get('/api/banking-setup', (req, res) => {
  res.status(200).json({
    message: 'Link your bank account for easy rent payments and reimbursements.',
    status: 'Not Connected',
  });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
