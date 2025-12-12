'use client'

import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { formatPrice } from '@/lib/utils'
import { mockListings } from '@/lib/mock-listings'
import { useListingOverrides } from '@/hooks/use-listing-overrides'

export default function SellerDashboardPage() {
  const { status } = useSession()
  const { getOverride } = useListingOverrides()

  const sellerListings = mockListings.map((listing) => {
    const override = getOverride(listing.id)
    return {
      id: listing.id,
      title: override?.title ?? listing.title,
      currentPrice:
        typeof override?.currentPrice === 'number' ? override.currentPrice : listing.currentPrice,
      views: 100,
      bids: listing.bidCount,
      status: 'Active',
    }
  })

  const totalListings = sellerListings.length
  const totalViews = sellerListings.reduce((sum, l) => sum + l.views, 0)
  const totalBids = sellerListings.reduce((sum, l) => sum + l.bids, 0)

  if (status === 'unauthenticated') {
    return (
      <div className="container mx-auto px-4 py-16 flex flex-col items-center justify-center text-center space-y-4">
        <h1 className="text-2xl md:text-3xl font-bold">Seller dashboard</h1>
        <p className="text-sm text-muted-foreground max-w-md">
          You need to be signed in to manage your listings. Use the mock account or create one via
          the signup form.
        </p>
        <Link href="/auth/signin">
          <Button>Go to sign in</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-1">Seller Dashboard</h1>
          <p className="text-muted-foreground text-sm">
            Manage your listings and track performance. Data is mock-only for now.
          </p>
        </div>

      <div className="grid gap-4 md:grid-cols-3 mb-8">
        <Card>
          <CardContent className="py-4">
            <p className="text-xs uppercase tracking-wide text-muted-foreground mb-1">Active listings</p>
            <p className="text-2xl font-semibold">{totalListings}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-4">
            <p className="text-xs uppercase tracking-wide text-muted-foreground mb-1">Total views</p>
            <p className="text-2xl font-semibold">{totalViews.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-4">
            <p className="text-xs uppercase tracking-wide text-muted-foreground mb-1">Total bids</p>
            <p className="text-2xl font-semibold">{totalBids.toLocaleString()}</p>
          </CardContent>
        </Card>
      </div>
        <Link href="/sell/new">
          <Button className="gap-2">
            Create New Listing
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {sellerListings.map((listing) => (
          <Card key={listing.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg line-clamp-2">{listing.title}</CardTitle>
              <CardDescription>Listing ID: {listing.id}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Current price</p>
                <p className="text-xl font-bold text-primary">{formatPrice(listing.currentPrice)}</p>
              </div>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>{listing.views} views</span>
                <span>{listing.bids} bids</span>
                <span
                  className={
                    listing.status === 'Active'
                      ? 'text-emerald-500 font-medium'
                      : 'text-muted-foreground'
                  }
                >
                  {listing.status}
                </span>
              </div>
              <div className="flex gap-2 pt-2">
                <Link href={`/listings/${listing.id}`} className="flex-1">
                  <Button variant="outline" className="w-full text-sm">
                    View Listing
                  </Button>
                </Link>
                <Link href={`/sell/edit/${listing.id}`} className="flex-1">
                  <Button variant="outline" className="w-full text-sm">
                    Edit
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
