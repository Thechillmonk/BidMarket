import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: 'electronics' },
      update: {},
      create: {
        name: 'Electronics',
        slug: 'electronics',
        description: 'Phones, laptops, cameras, and more',
        icon: '📱',
      },
    }),
    prisma.category.upsert({
      where: { slug: 'fashion' },
      update: {},
      create: {
        name: 'Fashion',
        slug: 'fashion',
        description: 'Clothing, shoes, and accessories',
        icon: '👕',
      },
    }),
    prisma.category.upsert({
      where: { slug: 'home-garden' },
      update: {},
      create: {
        name: 'Home & Garden',
        slug: 'home-garden',
        description: 'Furniture, decor, and garden items',
        icon: '🏠',
      },
    }),
    prisma.category.upsert({
      where: { slug: 'sports' },
      update: {},
      create: {
        name: 'Sports',
        slug: 'sports',
        description: 'Sports equipment and fitness gear',
        icon: '⚽',
      },
    }),
    prisma.category.upsert({
      where: { slug: 'collectibles' },
      update: {},
      create: {
        name: 'Collectibles',
        slug: 'collectibles',
        description: 'Rare items, antiques, and memorabilia',
        icon: '🎨',
      },
    }),
  ])

  console.log('✅ Categories created')

  // Create demo users
  const hashedPassword = await bcrypt.hash('password123', 12)

  const users = await Promise.all([
    prisma.user.upsert({
      where: { email: 'john@example.com' },
      update: {},
      create: {
        email: 'john@example.com',
        name: 'John Doe',
        password: hashedPassword,
        phone: '+91 98765 43210',
        location: 'Mumbai, Maharashtra',
        rating: 4.5,
        ratingCount: 12,
      },
    }),
    prisma.user.upsert({
      where: { email: 'jane@example.com' },
      update: {},
      create: {
        email: 'jane@example.com',
        name: 'Jane Smith',
        password: hashedPassword,
        phone: '+91 98765 43211',
        location: 'Delhi, NCR',
        rating: 4.8,
        ratingCount: 25,
      },
    }),
    prisma.user.upsert({
      where: { email: 'demo@example.com' },
      update: {},
      create: {
        email: 'demo@example.com',
        name: 'Demo User',
        password: hashedPassword,
        phone: '+91 98765 43212',
        location: 'Bangalore, Karnataka',
        rating: 4.2,
        ratingCount: 8,
      },
    }),
  ])

  console.log('✅ Users created')

  // Create demo listings
  const now = new Date()
  const listings = await Promise.all([
    prisma.listing.create({
      data: {
        title: 'iPhone 14 Pro Max - 256GB Deep Purple',
        description: 'Brand new iPhone 14 Pro Max in excellent condition. Includes original box, charger, and accessories. Never used, sealed pack.',
        images: ['https://via.placeholder.com/600x400?text=iPhone+14+Pro+Max'],
        startingPrice: 85000,
        currentPrice: 85000,
        buyNowPrice: 120000,
        condition: 'New',
        location: 'Mumbai, Maharashtra',
        auctionEndTime: new Date(now.getTime() + 2 * 60 * 60 * 1000), // 2 hours
        userId: users[0].id,
        categoryId: categories[0].id,
      },
    }),
    prisma.listing.create({
      data: {
        title: 'Sony PlayStation 5 Console with 2 Controllers',
        description: 'PS5 console in perfect working condition. Comes with 2 DualSense controllers and 3 games. Barely used.',
        images: ['https://via.placeholder.com/600x400?text=PlayStation+5'],
        startingPrice: 45000,
        currentPrice: 48000,
        buyNowPrice: 55000,
        condition: 'Like New',
        location: 'Delhi, NCR',
        auctionEndTime: new Date(now.getTime() + 5 * 60 * 60 * 1000), // 5 hours
        userId: users[1].id,
        categoryId: categories[0].id,
      },
    }),
    prisma.listing.create({
      data: {
        title: 'MacBook Air M2 2023 - 16GB RAM, 512GB SSD',
        description: 'Latest MacBook Air with M2 chip. Excellent condition, used for 3 months only. Includes original charger and box.',
        images: ['https://via.placeholder.com/600x400?text=MacBook+Air+M2'],
        startingPrice: 95000,
        currentPrice: 98000,
        buyNowPrice: 110000,
        condition: 'Like New',
        location: 'Bangalore, Karnataka',
        auctionEndTime: new Date(now.getTime() + 24 * 60 * 60 * 1000), // 1 day
        userId: users[2].id,
        categoryId: categories[0].id,
      },
    }),
    prisma.listing.create({
      data: {
        title: 'Canon EOS R6 Camera Body Only',
        description: 'Professional mirrorless camera in excellent condition. Low shutter count (5000). Perfect for photography enthusiasts.',
        images: ['https://via.placeholder.com/600x400?text=Canon+EOS+R6'],
        startingPrice: 180000,
        currentPrice: 180000,
        condition: 'Good',
        location: 'Pune, Maharashtra',
        auctionEndTime: new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000), // 3 days
        userId: users[0].id,
        categoryId: categories[0].id,
      },
    }),
    prisma.listing.create({
      data: {
        title: 'Nike Air Jordan 1 Retro High - Size 10',
        description: 'Authentic Nike Air Jordan 1 in excellent condition. Worn only twice. Comes with original box.',
        images: ['https://via.placeholder.com/600x400?text=Air+Jordan+1'],
        startingPrice: 12000,
        currentPrice: 12000,
        buyNowPrice: 18000,
        condition: 'Like New',
        location: 'Mumbai, Maharashtra',
        auctionEndTime: new Date(now.getTime() + 12 * 60 * 60 * 1000), // 12 hours
        userId: users[1].id,
        categoryId: categories[1].id,
      },
    }),
  ])

  console.log('✅ Listings created')

  // Create some bids
  await prisma.bid.create({
    data: {
      amount: 48000,
      userId: users[2].id,
      listingId: listings[1].id,
      isWinning: true,
    },
  })

  await prisma.bid.create({
    data: {
      amount: 98000,
      userId: users[0].id,
      listingId: listings[2].id,
      isWinning: true,
    },
  })

  console.log('✅ Bids created')

  console.log('🎉 Seeding completed successfully!')
  console.log('\n📝 Demo Accounts:')
  console.log('Email: john@example.com | Password: password123')
  console.log('Email: jane@example.com | Password: password123')
  console.log('Email: demo@example.com | Password: password123')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
