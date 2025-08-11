# IPO Admin Dashboard

A comprehensive IPO management dashboard with authentication and backend API.

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation & Setup

1. **Clone or download the project**
2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the application:**
   ```bash
   npm start
   ```
   
   This will start both frontend and backend servers:
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

### Alternative Commands

```bash
# Run frontend and backend together
npm run dev:full

# Run only frontend
npm run dev

# Run only backend
npm run server

# Build for production
npm run build
```

## 🔐 Default Login Credentials

- **Email:** admin@bluestock.com
- **Password:** admin123

Or create a new account using the registration form.

## 📱 Features

### ✅ Authentication System
- **Sign In** - Login with email/password
- **Create Account** - User registration with validation
- **Forgot Password** - Password reset functionality
- **JWT Authentication** - Secure token-based auth

### ✅ Dashboard
- **IPO Statistics** - Visual charts and analytics
- **Circular Charts** - IPO gain/loss visualization
- **Quick Links** - Direct access to financial websites
- **Main Board IPO** - Real-time IPO tracking

### ✅ IPO Management
- **Add New IPOs** - Comprehensive IPO registration form
- **Edit IPOs** - Update existing IPO information
- **Delete IPOs** - Remove IPO entries
- **Table View** - Sortable and filterable IPO listings

### ✅ Mobile Responsive
- **Mobile First** - Optimized for mobile devices
- **Tablet Support** - Perfect tablet experience
- **Desktop** - Full desktop functionality
- **Touch Friendly** - Proper touch targets and gestures

## 🛠 Technology Stack

### Frontend
- React 18 with TypeScript
- Tailwind CSS for styling
- Lucide React for icons
- Vite for development

### Backend
- Node.js with Express.js
- JWT for authentication
- bcryptjs for password hashing
- CORS enabled for cross-origin requests

## 📁 Project Structure

```
├── src/
│   ├── components/
│   │   ├── Auth/           # Login, Register, Forgot Password
│   │   ├── Dashboard/      # Dashboard components
│   │   ├── IPO/           # IPO management components
│   │   └── Layout/        # Header, Sidebar, Layout
│   ├── hooks/             # Custom React hooks
│   ├── types/             # TypeScript type definitions
│   └── App.tsx            # Main application component
├── server/
│   └── index.cjs          # Backend API server
├── .env                   # Environment variables
└── package.json           # Dependencies and scripts
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/forgot-password` - Password reset

### IPOs
- `GET /api/ipos` - Get all IPOs
- `POST /api/ipos` - Create new IPO
- `PUT /api/ipos/:id` - Update IPO
- `DELETE /api/ipos/:id` - Delete IPO

### Dashboard
- `GET /api/admin/stats` - Get dashboard statistics
- `GET /api/health` - Health check

## 📱 Responsive Breakpoints

- **Mobile:** < 640px
- **Tablet:** 640px - 1024px
- **Desktop:** > 1024px

## 🎨 Design Features

- **Modern UI** - Clean, professional interface
- **Bluestock Branding** - Consistent brand colors and typography
- **Interactive Charts** - Visual data representation
- **Form Validation** - Client and server-side validation
- **Error Handling** - Comprehensive error messages
- **Loading States** - Smooth user experience

## 🔒 Security Features

- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - bcrypt password encryption
- **Input Validation** - Prevent malicious inputs
- **CORS Protection** - Controlled cross-origin access

## 🚀 Production Deployment

1. **Build the application:**
   ```bash
   npm run build
   ```

2. **Set environment variables:**
   - Update `.env` with production values
   - Use a strong JWT secret
   - Configure database connection

3. **Deploy:**
   - Frontend: Deploy `dist/` folder to static hosting
   - Backend: Deploy to Node.js hosting service

## 📞 Support

For issues or questions, please check the console logs for detailed error messages.

## 📄 License

This project is licensed under the MIT License.