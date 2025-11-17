# BidMarket - Auction Marketplace

A modern OLX-style marketplace with real-time auction features built with Next.js, TypeScript, and PostgreSQL.

## Features

### Core Features
- 🔐 **User Authentication** - Secure signup/login with NextAuth.js
- 📝 **Product Listings** - Create and manage product listings
- 🎯 **Live Auctions** - Real-time bidding with Socket.io
- 💬 **Messaging System** - Direct communication between buyers and sellers
- ⭐ **User Ratings & Reviews** - Build trust with community feedback
- 💖 **Watchlist** - Save favorite items for later
- 🔍 **Advanced Search** - Filter by category, price, location, and more
- 📱 **Responsive Design** - Works seamlessly on all devices

### Auction Features
- Set starting price and auction duration
- Real-time bid updates
- Automatic bid increment system
- Countdown timers
- Email notifications for outbids and auction end
- Buy-it-now option

## Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI + shadcn/ui
- **Icons**: Lucide React
- **Real-time**: Socket.io Client

### Backend
- **API**: Next.js API Routes
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: NextAuth.js
- **Real-time**: Socket.io

## Getting Started

### Prerequisites
- Node.js 18+ installed
- PostgreSQL database (local or cloud)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   cd bidmarket
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```
   
   Update the following variables:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/bidmarket"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key-here"
   ```

4. **Set up the database**
   ```bash
   # Generate Prisma Client
   npx prisma generate
   
   # Run migrations
   npx prisma migrate dev --name init
   
   # (Optional) Seed the database
   npx prisma db seed
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## Database Schema

The application uses the following main models:

- **User** - User accounts with authentication
- **Listing** - Product listings with auction details
- **Bid** - Bids placed on listings
- **Category** - Product categories
- **Message** - Direct messages between users
- **Watchlist** - Saved items
- **Review** - User ratings and reviews

## Project Structure

```
bidmarket/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── listings/          # Listing pages
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ui/               # UI components (shadcn/ui)
│   ├── navbar.tsx        # Navigation bar
│   └── listing-grid.tsx  # Listing grid component
├── lib/                   # Utility functions
│   ├── prisma.ts         # Prisma client
│   └── utils.ts          # Helper functions
├── prisma/               # Database schema and migrations
│   └── schema.prisma     # Prisma schema
└── public/               # Static assets
```

## API Routes

### Authentication
- `POST /api/auth/signup` - Create new user account
- `POST /api/auth/signin` - Sign in user
- `POST /api/auth/signout` - Sign out user

### Listings
- `GET /api/listings` - Get all listings (with filters)
- `GET /api/listings/:id` - Get single listing
- `POST /api/listings` - Create new listing
- `PUT /api/listings/:id` - Update listing
- `DELETE /api/listings/:id` - Delete listing

### Bids
- `GET /api/listings/:id/bids` - Get bids for a listing
- `POST /api/listings/:id/bids` - Place a bid

### Messages
- `GET /api/messages` - Get user messages
- `POST /api/messages` - Send a message

### Watchlist
- `GET /api/watchlist` - Get user watchlist
- `POST /api/watchlist` - Add to watchlist
- `DELETE /api/watchlist/:id` - Remove from watchlist

## Development

### Running Prisma Studio
```bash
npx prisma studio
```

### Database Migrations
```bash
# Create a new migration
npx prisma migrate dev --name migration_name

# Reset database
npx prisma migrate reset
```

### Linting
```bash
npm run lint
```

### Building for Production
```bash
npm run build
npm start
```

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Database Hosting
- **Supabase** - Free PostgreSQL hosting
- **Railway** - Easy PostgreSQL deployment
- **Neon** - Serverless PostgreSQL

## Environment Variables

Required environment variables:

```env
# Database
DATABASE_URL="postgresql://..."

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"

# Optional: Email notifications
EMAIL_SERVER_HOST="smtp.gmail.com"
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER="your-email@gmail.com"
EMAIL_SERVER_PASSWORD="your-app-password"
EMAIL_FROM="noreply@bidmarket.com"

# Optional: Image uploads
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"
```

## Features Roadmap

- [ ] Email notifications
- [ ] Image upload with Cloudinary
- [ ] Payment integration
- [ ] Advanced search filters
- [ ] User dashboard
- [ ] Seller analytics
- [ ] Mobile app (React Native)
- [ ] Admin panel

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Support

For support, email support@bidmarket.com or open an issue on GitHub.
