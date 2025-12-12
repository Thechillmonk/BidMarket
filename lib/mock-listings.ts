export interface MockListing {
    id: string
    title: string
    currentPrice: number
    images: string[]
    auctionEndTime: string
    location: string
    bidCount: number
    category: string
}

export const mockListings: MockListing[] = [
    {
        id: '1',
        title: 'iPhone 14 Pro Max - 256GB',
        currentPrice: 85000,
        images: ['https://images.unsplash.com/photo-1678652197831-2d180705cd2c?w=800&q=80'],
        auctionEndTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
        location: 'Mumbai, Maharashtra',
        bidCount: 12,
        category: 'Electronics',
    },
    {
        id: '2',
        title: 'Sony PlayStation 5 Console',
        currentPrice: 45000,
        images: ['https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800&q=80'],
        auctionEndTime: new Date(Date.now() + 5 * 60 * 60 * 1000).toISOString(),
        location: 'Delhi, NCR',
        bidCount: 8,
        category: 'Electronics',
    },
    {
        id: '3',
        title: 'MacBook Air M2 2023',
        currentPrice: 95000,
        images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80'],
        auctionEndTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        location: 'Bangalore, Karnataka',
        bidCount: 15,
        category: 'Electronics',
    },
    {
        id: '4',
        title: 'Canon EOS R6 Camera Body',
        currentPrice: 180000,
        images: ['https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&q=80'],
        auctionEndTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
        location: 'Pune, Maharashtra',
        bidCount: 5,
        category: 'Electronics',
    },
    {
        id: '5',
        title: 'Samsung 65" 4K Smart TV',
        currentPrice: 75000,
        images: ['https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80'],
        auctionEndTime: new Date(Date.now() + 18 * 60 * 60 * 1000).toISOString(),
        location: 'Hyderabad, Telangana',
        bidCount: 9,
        category: 'Electronics',
    },
    {
        id: '6',
        title: 'Sony WH-1000XM5 Headphones',
        currentPrice: 28000,
        images: ['https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&q=80'],
        auctionEndTime: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(),
        location: 'Chennai, Tamil Nadu',
        bidCount: 14,
        category: 'Electronics',
    },
    {
        id: '7',
        title: 'Apple Watch Series 9',
        currentPrice: 42000,
        images: ['https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=800&q=80'],
        auctionEndTime: new Date(Date.now() + 10 * 60 * 60 * 1000).toISOString(),
        location: 'Kolkata, West Bengal',
        bidCount: 18,
        category: 'Electronics',
    },
    {
        id: '8',
        title: 'DJI Mavic Air 2 Drone',
        currentPrice: 65000,
        images: ['https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=80'],
        auctionEndTime: new Date(Date.now() + 36 * 60 * 60 * 1000).toISOString(),
        location: 'Ahmedabad, Gujarat',
        bidCount: 6,
        category: 'Electronics',
    },
]
