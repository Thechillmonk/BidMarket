import { notFound } from 'next/navigation'
import { mockListings } from '@/lib/mock-listings'
import { ListingDetail } from '@/components/listing-detail'

interface ListingPageProps {
  params: { id: string }
}

export default function ListingPage({ params }: ListingPageProps) {
  const listing = mockListings.find((item) => item.id === params.id)

  if (!listing) {
    return notFound()
  }

  return (
    <ListingDetail
      listing={{
        id: listing.id,
        title: listing.title,
        location: listing.location,
        images: listing.images,
        auctionEndTime: listing.auctionEndTime,
        currentPrice: listing.currentPrice,
        bidCount: listing.bidCount,
      }}
    />
  )
}
