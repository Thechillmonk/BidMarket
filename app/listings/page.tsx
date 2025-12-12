import { ListingGrid } from '@/components/listing-grid'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Search, SlidersHorizontal } from 'lucide-react'
import { useState } from 'react'

export default function ListingsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [sortBy, setSortBy] = useState<'endingSoon' | 'priceLow' | 'priceHigh' | 'mostBids'>('endingSoon')

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4 text-foreground">Browse Auctions</h1>
        
        {/* Search and Filters */}
        <div className="flex flex-col gap-4 mb-6 md:flex-row md:items-center">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              type="search"
              placeholder="Search for items..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2 md:w-auto">
            <Button variant="outline" className="gap-2">
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </Button>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="rounded-md border border-input bg-background px-2 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="endingSoon">Ending soon</option>
              <option value="priceLow">Price: Low to high</option>
              <option value="priceHigh">Price: High to low</option>
              <option value="mostBids">Most bids</option>
            </select>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 flex-wrap">
          {['All', 'Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Collectibles', 'Vehicles'].map((cat) => (
            <Button
              key={cat}
              variant={cat === activeCategory ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>

      {/* Listings Grid */}
      <ListingGrid searchQuery={searchQuery} category={activeCategory} sortBy={sortBy} />
    </div>
  )
}
