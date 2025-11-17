import { ListingGrid } from '@/components/listing-grid'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Search, SlidersHorizontal } from 'lucide-react'

export default function ListingsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4 text-foreground">Browse Auctions</h1>
        
        {/* Search and Filters */}
        <div className="flex gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              type="search"
              placeholder="Search for items..."
              className="pl-10"
            />
          </div>
          <Button variant="outline" className="gap-2">
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </Button>
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 flex-wrap">
          {['All', 'Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Collectibles', 'Vehicles'].map((cat) => (
            <Button
              key={cat}
              variant={cat === 'All' ? 'default' : 'outline'}
              size="sm"
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>

      {/* Listings Grid */}
      <ListingGrid />
    </div>
  )
}
