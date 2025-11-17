# 🚀 Quick Start Guide

Get BidMarket running in 5 minutes!

## Step 1: Install Dependencies (Currently Running)

```bash
npm install
```

Wait for the installation to complete...

## Step 2: Set Up Environment Variables

Create a `.env` file:

```bash
# Copy the example file
copy .env.example .env
```

**Minimum Required Configuration:**

```env
# Use a free PostgreSQL database from Supabase or Neon
DATABASE_URL="postgresql://user:password@host:5432/bidmarket"

# Generate a secret key (run this in PowerShell):
# [Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-generated-secret-here"
```

### Quick Database Setup with Supabase (Free)

1. Go to https://supabase.com/dashboard
2. Click "New Project"
3. Fill in project details
4. Wait for database to be created
5. Go to Settings → Database
6. Copy the "Connection String" (URI format)
7. Paste it as your `DATABASE_URL`

## Step 3: Initialize Database

```bash
# Generate Prisma Client
npx prisma generate

# Create database tables
npx prisma migrate dev --name init

# (Optional) Add sample data
npx prisma db seed
```

## Step 4: Run the Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser!

## 🎉 You're Done!

### What You Can Do Now:

1. **Browse the homepage** - See the beautiful UI
2. **Sign up** - Create a new account at `/auth/signup`
3. **Browse listings** - Check out auctions at `/listings`
4. **Create a listing** - Click "Sell" to list an item

### Demo Accounts (if you ran the seed):

```
Email: demo@example.com
Password: password123
```

## 📚 Next Steps

- Read [SETUP.md](./SETUP.md) for detailed configuration
- Read [README.md](./README.md) for full documentation
- Customize the design and add your branding
- Deploy to production (see README.md)

## ⚠️ Troubleshooting

**Port 3000 already in use?**
```bash
# Use a different port
$env:PORT=3001; npm run dev
```

**Database connection error?**
- Check your DATABASE_URL is correct
- Ensure the database exists
- Verify network connectivity

**Module not found errors?**
```bash
# Delete and reinstall
Remove-Item -Recurse -Force node_modules
npm install
```

## 🆘 Need Help?

1. Check the error message in the terminal
2. Review SETUP.md for detailed instructions
3. Ensure all environment variables are set
4. Try restarting the dev server

---

**Happy Building! 🎨**
