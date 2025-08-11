const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5001;
const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-here';

const USERS_FILE = path.join(__dirname, 'users.json');

// Load users from JSON file or create default admin
let users = [];
if (fs.existsSync(USERS_FILE)) {
  users = JSON.parse(fs.readFileSync(USERS_FILE, 'utf8'));
} else {
  users = [
    {
      id: '1',
      name: 'Admin',
      email: 'admin@bluestock.com',
      password: bcrypt.hashSync('admin123', 10),
      role: 'admin',
      createdAt: new Date().toISOString()
    }
  ];
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173', 'http://localhost:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

let ipos = [
  {
    id: '1',
    companyName: 'Adani Power',
    symbol: 'ADANIPOWER',
    priceBand: '₹ 329 - 136',
    lotSize: 50,
    price: 329,
    openDate: '2023-06-03',
    closeDate: '2024-06-05',
    listingDate: '2023-06-10',
    issueSize: '4553.15 Cr.',
    issueType: 'Book Built',
    rhpLink: 'https://example.com/rhp1.pdf',
    drhpLink: 'https://example.com/drhp1.pdf',
    status: 'ongoing',
    gainLoss: 15.5,
    listingPrice: 350,
    listingGain: 6.4,
    cmp: 340,
    currentReturn: 3.3,
    totalAmount: 455315000000,
    category: 'mainboard',
    companyLogo: '',
    createdBy: '1'
  },
  {
    id: '2',
    companyName: 'VBL LTD',
    symbol: 'VBLLTD',
    priceBand: '₹ 229 - 136',
    lotSize: 75,
    price: 229,
    openDate: '2024-06-03',
    closeDate: '2024-06-05',
    listingDate: '2018-06-10',
    issueSize: '1330.15 Cr.',
    issueType: 'Book Built',
    rhpLink: 'https://example.com/rhp2.pdf',
    drhpLink: 'https://example.com/drhp2.pdf',
    status: 'upcoming',
    listingPrice: 245,
    listingGain: 7.0,
    cmp: 240,
    currentReturn: 4.8,
    totalAmount: 133015000000,
    category: 'mainboard',
    companyLogo: '',
    createdBy: '1'
  },
  {
    id: '3',
    companyName: 'Tata Motors',
    symbol: 'TATAMOTOR',
    priceBand: '₹ 12549 - 136',
    lotSize: 75,
    price: 12549,
    openDate: '2024-06-03',
    closeDate: '2024-06-05',
    listingDate: '2016-06-10',
    issueSize: '1340.15 Cr.',
    issueType: 'Book Built',
    rhpLink: 'https://example.com/rhp3.pdf',
    drhpLink: 'https://example.com/drhp3.pdf',
    status: 'listed',
    gainLoss: -5.2,
    listingPrice: 11900,
    listingGain: -5.2,
    cmp: 11800,
    currentReturn: -6.0,
    totalAmount: 134015000000,
    category: 'mainboard',
    companyLogo: '',
    createdBy: '1'
  },
  {
    id: '4',
    companyName: 'HDFC LTD',
    symbol: 'HDFCLTD',
    priceBand: '₹ 1244 - 136',
    lotSize: 100,
    price: 1244,
    openDate: '2024-06-03',
    closeDate: '2024-06-05',
    listingDate: '2029-06-11',
    issueSize: '830.15 Cr.',
    issueType: 'Book Built',
    rhpLink: 'https://example.com/rhp4.pdf',
    drhpLink: 'https://example.com/drhp4.pdf',
    status: 'upcoming',
    listingPrice: 1300,
    listingGain: 4.5,
    cmp: 1280,
    currentReturn: 2.9,
    totalAmount: 83015000000,
    category: 'mainboard',
    companyLogo: '',
    createdBy: '1'
  }
];

// Helper function to generate JWT token
const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: '24h' }
  );
};

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ success: false, error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ success: false, error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, error: 'All fields are required' });
    }

    if (password.length < 6) {
      return res.status(400).json({ success: false, error: 'Password must be at least 6 characters' });
    }

    // Check if user already exists
    const existingUser = users.find(user => user.email === email);
    if (existingUser) {
      return res.status(400).json({ success: false, error: 'User already exists with this email' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password: hashedPassword,
      role: 'admin',
      createdAt: new Date().toISOString()
    };

    users.push(newUser);

    // Generate token
    const token = generateToken(newUser);

    // Return user data (without password)
    const { password: _, ...userWithoutPassword } = newUser;
    
    res.status(201).json({
      success: true,
      message: 'Account created successfully',
      user: userWithoutPassword,
      token
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Email and password are required' });
    }

    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }

    // Generate token
    const token = generateToken(user);

    // Return user data (without password)
    const { password: _, ...userWithoutPassword } = user;
    
    res.json({
      success: true,
      message: 'Login successful',
      user: userWithoutPassword,
      token
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

app.post('/api/auth/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ success: false, error: 'Email is required' });
    }

    // Find user
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(404).json({ success: false, error: 'No account found with this email address' });
    }

    // In a real application, you would send an email with a reset link
    // For demo purposes, we'll just return a success message
    res.json({
      success: true,
      message: 'Password reset link has been sent to your email address'
    });
  } catch (error) {
    console.error('Forgot password error:', error);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

// IPO Routes
app.get('/api/ipos', authenticateToken, (req, res) => {
  try {
    res.json({
      success: true,
      data: ipos
    });
  } catch (error) {
    console.error('Get IPOs error:', error);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

app.post('/api/ipos', authenticateToken, (req, res) => {
  try {
    const newIPO = {
      id: Date.now().toString(),
      ...req.body,
      createdBy: req.user.id,
      createdAt: new Date().toISOString()
    };

    ipos.push(newIPO);

    res.status(201).json({
      success: true,
      message: 'IPO created successfully',
      data: newIPO
    });
  } catch (error) {
    console.error('Create IPO error:', error);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

app.put('/api/ipos/:id', authenticateToken, (req, res) => {
  try {
    const { id } = req.params;
    const ipoIndex = ipos.findIndex(ipo => ipo.id === id);

    if (ipoIndex === -1) {
      return res.status(404).json({ success: false, error: 'IPO not found' });
    }

    ipos[ipoIndex] = {
      ...ipos[ipoIndex],
      ...req.body,
      updatedAt: new Date().toISOString()
    };

    res.json({
      success: true,
      message: 'IPO updated successfully',
      data: ipos[ipoIndex]
    });
  } catch (error) {
    console.error('Update IPO error:', error);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

app.delete('/api/ipos/:id', authenticateToken, (req, res) => {
  try {
    const { id } = req.params;
    const ipoIndex = ipos.findIndex(ipo => ipo.id === id);

    if (ipoIndex === -1) {
      return res.status(404).json({ success: false, error: 'IPO not found' });
    }

    ipos.splice(ipoIndex, 1);

    res.json({
      success: true,
      message: 'IPO deleted successfully'
    });
  } catch (error) {
    console.error('Delete IPO error:', error);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

// Dashboard stats
app.get('/api/admin/stats', authenticateToken, (req, res) => {
  try {
    const stats = {
      totalIPOs: ipos.length,
      iposInGain: ipos.filter(ipo => ipo.gainLoss && ipo.gainLoss > 0).length,
      iposInLoss: ipos.filter(ipo => ipo.gainLoss && ipo.gainLoss < 0).length,
      upcoming: ipos.filter(ipo => ipo.status === 'upcoming').length,
      newListed: ipos.filter(ipo => ipo.status === 'listed').length,
      ongoing: ipos.filter(ipo => ipo.status === 'ongoing').length
    };

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ success: false, error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`📡 API endpoints available at http://localhost:${PORT}/api`);
  console.log(`🔐 Default login: admin@bluestock.com / admin123`);
  console.log(`📱 Frontend should be running on http://localhost:5173`);
});

module.exports = app;