'use client'

import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { mockListings } from '@/lib/mock-listings'
import { useListingOverrides } from '@/hooks/use-listing-overrides'

interface EditListingPageProps {
  params: { id: string }
}

export default function EditListingPage({ params }: EditListingPageProps) {
  const router = useRouter()
  const { getOverride, saveOverride } = useListingOverrides()
  const base = mockListings.find((l) => l.id === params.id)

  const existing = getOverride(params.id)

  const [title, setTitle] = useState(existing?.title ?? base?.title ?? '')
  const [price, setPrice] = useState(
    existing?.currentPrice?.toString() ?? (base ? base.currentPrice.toString() : '')
  )

  useEffect(() => {
    if (!base) {
      // If listing not found in mock data, go back to dashboard
      router.replace('/sell/dashboard')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (!base) {
    return null
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const numericPrice = Number(price)
    if (!title || !numericPrice || Number.isNaN(numericPrice)) {
      alert('Enter a valid title and price')
      return
    }

    saveOverride(params.id, { title, currentPrice: numericPrice })
    alert('Listing updated (mock). Changes will reflect in your dashboard and listings.')
    router.push('/sell/dashboard')
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="max-w-xl mx-auto">
        <CardHeader>
          <CardTitle>Edit Listing</CardTitle>
          <CardDescription>Update basic details for your listing (mock only).</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">Current Price</Label>
              <Input
                id="price"
                type="number"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />
            </div>
            <div className="flex justify-end gap-3">
              <Button type="button" variant="outline" onClick={() => router.back()}>
                Cancel
              </Button>
              <Button type="submit">Save Changes</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
