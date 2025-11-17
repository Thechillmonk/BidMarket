import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const bids = await prisma.bid.findMany({
      where: {
        listingId: params.id,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json(bids)
  } catch (error) {
    console.error('Error fetching bids:', error)
    return NextResponse.json(
      { error: 'Failed to fetch bids' },
      { status: 500 }
    )
  }
}

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const { amount, userId } = body

    if (!amount || !userId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Get current listing
    const listing = await prisma.listing.findUnique({
      where: { id: params.id },
      include: {
        bids: {
          orderBy: { amount: 'desc' },
          take: 1,
        },
      },
    })

    if (!listing) {
      return NextResponse.json(
        { error: 'Listing not found' },
        { status: 404 }
      )
    }

    // Check if auction has ended
    if (new Date() > listing.auctionEndTime) {
      return NextResponse.json(
        { error: 'Auction has ended' },
        { status: 400 }
      )
    }

    // Check if bid is higher than current price
    if (amount <= listing.currentPrice) {
      return NextResponse.json(
        { error: 'Bid must be higher than current price' },
        { status: 400 }
      )
    }

    // Create bid and update listing in a transaction
    const result = await prisma.$transaction(async (tx) => {
      // Mark previous winning bid as not winning
      if (listing.bids.length > 0) {
        await tx.bid.updateMany({
          where: {
            listingId: params.id,
            isWinning: true,
          },
          data: {
            isWinning: false,
          },
        })
      }

      // Create new bid
      const bid = await tx.bid.create({
        data: {
          amount: parseFloat(amount),
          userId,
          listingId: params.id,
          isWinning: true,
        },
        include: {
          user: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      })

      // Update listing current price
      await tx.listing.update({
        where: { id: params.id },
        data: { currentPrice: parseFloat(amount) },
      })

      return bid
    })

    return NextResponse.json(result, { status: 201 })
  } catch (error) {
    console.error('Error creating bid:', error)
    return NextResponse.json(
      { error: 'Failed to create bid' },
      { status: 500 }
    )
  }
}
