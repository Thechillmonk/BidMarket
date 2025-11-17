# BidMarket Setup Guide

## Quick Start

Follow these steps to get BidMarket running on your local machine.

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Next.js 14
- React 18
- Prisma (Database ORM)
- NextAuth.js (Authentication)
- Tailwind CSS (Styling)
- shadcn/ui components
- And more...

### 2. Set Up Database

#### Option A: Local PostgreSQL

1. Install PostgreSQL on your machine
2. Create a new database:
   ```sql
   CREATE DATABASE bidmarket;
   ```

3. Update `.env` file:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/bidmarket?schema=public"
   ```

#### Option B: Cloud Database (Recommended for beginners)

**Using Supabase (Free):**

1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Go to Settings → Database
4. Copy the connection string (URI format)
5. Update `.env` file with the connection string

**Using Neon (Free):**

1. Go to [neon.tech](https://neon.tech)
2. Create a new project
3. Copy the connection string
4. Update `.env` file

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Update the following variables:

```env
# Database - REQUIRED
DATABASE_URL="your-database-connection-string"

# NextAuth - REQUIRED
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="run-this-command-to-generate: openssl rand -base64 32"

# Optional: Email notifications
EMAIL_SERVER_HOST="smtp.gmail.com"
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER="your-email@gmail.com"
EMAIL_SERVER_PASSWORD="your-app-password"
EMAIL_FROM="noreply@bidmarket.com"
```

**Generate NEXTAUTH_SECRET:**

Windows (PowerShell):
```powershell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

Mac/Linux:
```bash
openssl rand -base64 32
```

### 4. Initialize Database

Run Prisma migrations to create database tables:

```bash
npx prisma migrate dev --name init
```

This will:
- Create all necessary tables
- Generate Prisma Client
- Set up the database schema

### 5. (Optional) Seed Database

Create sample data for testing:

```bash
npx prisma db seed
```

### 6. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
bidmarket/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── auth/         # Authentication endpoints
│   │   └── listings/     # Listing endpoints
│   ├── auth/             # Auth pages (signin/signup)
│   ├── listings/         # Listing pages
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home page
│   └── globals.css       # Global styles
├── components/            # React components
│   ├── ui/               # UI components (shadcn/ui)
│   ├── navbar.tsx        # Navigation bar
│   └── listing-grid.tsx  # Listing grid
├── lib/                   # Utility functions
│   ├── auth.ts           # NextAuth configuration
│   ├── prisma.ts         # Prisma client
│   └── utils.ts          # Helper functions
├── prisma/               # Database
│   └── schema.prisma     # Database schema
└── public/               # Static files
```

## Common Issues & Solutions

### Issue: "Cannot connect to database"

**Solution:**
- Check your DATABASE_URL is correct
- Ensure PostgreSQL is running
- Verify database exists
- Check firewall settings

### Issue: "Module not found" errors

**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install

# Clear Next.js cache
rm -rf .next
```

### Issue: Prisma Client errors

**Solution:**
```bash
# Regenerate Prisma Client
npx prisma generate

# Reset database (WARNING: deletes all data)
npx prisma migrate reset
```

### Issue: Port 3000 already in use

**Solution:**
```bash
# Use a different port
PORT=3001 npm run dev

# Or kill the process using port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:3000 | xargs kill
```

## Features Checklist

### Implemented ✅
- [x] User authentication (signup/signin)
- [x] Database schema with Prisma
- [x] Product listings CRUD
- [x] Bidding system
- [x] Category filtering
- [x] Responsive UI with Tailwind CSS
- [x] Modern UI components (shadcn/ui)

### Coming Soon 🚧
- [ ] Real-time bidding with Socket.io
- [ ] Image upload functionality
- [ ] Email notifications
- [ ] User dashboard
- [ ] Messaging system
- [ ] Payment integration
- [ ] Advanced search & filters

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint

# Open Prisma Studio (Database GUI)
npx prisma studio

# Create a new migration
npx prisma migrate dev --name migration_name

# View database in browser
npx prisma studio
```

## Testing the Application

### 1. Create an Account
1. Go to http://localhost:3000
2. Click "Sign Up"
3. Fill in your details
4. Create account

### 2. Browse Listings
1. Go to "Browse Auctions"
2. View available items
3. Click on an item to see details

### 3. Create a Listing
1. Click "Sell" button
2. Fill in listing details
3. Set auction duration
4. Submit listing

### 4. Place a Bid
1. Open a listing
2. Enter bid amount
3. Submit bid
4. View bid history

## Production Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables
5. Deploy

### Database for Production

Use a managed PostgreSQL service:
- **Supabase** - Free tier available
- **Neon** - Serverless PostgreSQL
- **Railway** - Easy deployment
- **AWS RDS** - Enterprise option

## Support

If you encounter any issues:

1. Check this SETUP.md file
2. Review the README.md
3. Check the console for error messages
4. Ensure all environment variables are set
5. Verify database connection

## Next Steps

After setup:

1. Customize the design to match your brand
2. Add more categories
3. Implement image uploads
4. Set up email notifications
5. Add payment processing
6. Deploy to production

Happy coding! 🚀
