import { ListingGrid } from '@/components/listing-grid'

export default function WatchlistPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2 text-foreground">Your Watchlist</h1>
        <p className="text-muted-foreground text-sm">
          Items you&apos;ve saved from the auctions. This is stored only in your browser for now.
        </p>
      </div>
      <ListingGrid onlyWatchlisted sortBy="endingSoon" />
    </div>
  )
}
