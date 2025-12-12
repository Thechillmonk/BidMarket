'use client'

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { mockListings } from '@/lib/mock-listings'
import { formatPrice } from '@/lib/utils'

export default function AdminPage() {
  const totalListings = mockListings.length
  const totalVolume = mockListings.reduce((sum, l) => sum + l.currentPrice, 0)
  const totalBids = mockListings.reduce((sum, l) => sum + l.bidCount, 0)

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-1">Admin Panel</h1>
        <p className="text-sm text-muted-foreground">
          Mock admin view. No real data is modified here.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3 mb-8">
        <Card>
          <CardContent className="py-4">
            <p className="text-xs uppercase tracking-wide text-muted-foreground mb-1">Total listings</p>
            <p className="text-2xl font-semibold">{totalListings}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-4">
            <p className="text-xs uppercase tracking-wide text-muted-foreground mb-1">Total volume</p>
            <p className="text-2xl font-semibold">{formatPrice(totalVolume)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-4">
            <p className="text-xs uppercase tracking-wide text-muted-foreground mb-1">Total bids</p>
            <p className="text-2xl font-semibold">{totalBids.toLocaleString()}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Moderation queue</CardTitle>
          <CardDescription>Coming soon. This will show listings and reports to review.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            This is a placeholder admin panel. You can expand it later with real moderation tools,
            user management, and platform settings.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
