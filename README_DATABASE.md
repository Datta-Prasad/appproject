# MongoDB Database Setup

## Prerequisites
- Node.js installed
- MongoDB Atlas account (connection string provided)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file in root directory:
```
MONGODB_URI=mongodb+srv://admin:datta123@cluster0.lbtgcx3.mongodb.net/appprojec?retryWrites=true&w=majority
PORT=5000
```

## Running the Application

### Option 1: Run both frontend and backend together
```bash
npm run dev:all
```

### Option 2: Run separately

**Terminal 1 - Backend Server:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

## Database Seeding

To populate the database with initial catalog data:
```bash
npm run seed
```

## API Endpoints

### Catalog
- `GET /api/catalog` - Get all catalog items
- `GET /api/catalog/:id` - Get single catalog item
- `POST /api/catalog` - Create catalog item
- `PUT /api/catalog/:id` - Update catalog item
- `DELETE /api/catalog/:id` - Delete catalog item

### Users
- `POST /api/users/login` - Login/Register user
- `PUT /api/users/:id/property` - Update user property details
- `GET /api/users/:id` - Get user by ID

### Payments
- `POST /api/payments` - Create payment
- `GET /api/payments/:transactionId` - Get payment by transaction ID
- `GET /api/payments/user/:userId` - Get user payments

## Database Collections

1. **catalogitems** - Stores improvement catalog items
2. **users** - Stores user accounts and property details
3. **payments** - Stores payment transactions

## Security Note

⚠️ **Important**: The MongoDB connection string contains credentials. In production:
- Use environment variables
- Never commit `.env` file to version control
- Use MongoDB Atlas IP whitelist
- Implement proper authentication and authorization

