'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'

interface PreviewImage {
  id: string
  url: string
}

export default function NewListingPage() {
  const { status } = useSession()
  const [title, setTitle] = useState('')
  const [price, setPrice] = useState('')
  const [description, setDescription] = useState('')
  const [images, setImages] = useState<PreviewImage[]>([])
  const [imageError, setImageError] = useState<string | null>(null)

  const handleFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return

    const maxImages = 10
    const maxSizeMb = 5

    const remainingSlots = maxImages - images.length
    if (remainingSlots <= 0) {
      setImageError(`You can upload up to ${maxImages} images.`)
      return
    }

    const selectedFiles = Array.from(files).slice(0, remainingSlots)
    const newImages: PreviewImage[] = []

    for (const file of selectedFiles) {
      if (!file.type.startsWith('image/')) {
        setImageError('Only image files are allowed.')
        continue
      }
      if (file.size > maxSizeMb * 1024 * 1024) {
        setImageError(`Each image must be smaller than ${maxSizeMb}MB.`)
        continue
      }

      const url = URL.createObjectURL(file)
      newImages.push({ id: `${file.name}-${file.size}-${file.lastModified}`, url })
    }

    if (newImages.length > 0) {
      setImages((prev) => [...prev, ...newImages])
      setImageError(null)
    }
  }

  const removeImage = (id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Mock only
    alert('This is a mock create-listing form. No data is saved yet.')
  }

  if (status === 'unauthenticated') {
    return (
      <div className="container mx-auto px-4 py-16 flex flex-col items-center justify-center text-center space-y-4">
        <h1 className="text-2xl md:text-3xl font-bold">Create listing</h1>
        <p className="text-sm text-muted-foreground max-w-md">
          You need to be signed in to create a listing. Use the mock account or create one via the
          signup form.
        </p>
        <Link href="/auth/signin">
          <Button>Go to sign in</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle>Create New Listing</CardTitle>
          <CardDescription>
            This is a mock form. You can design your listing fields and image uploads here.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. iPhone 14 Pro Max - 256GB"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="price">Starting Price</Label>
              <Input
                id="price"
                type="number"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="e.g. 50000"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your item, condition, and any important details."
                rows={4}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="images">Images</Label>
              <Input
                id="images"
                type="file"
                multiple
                accept="image/*"
                onChange={handleFilesChange}
              />
              {imageError && (
                <p className="text-xs text-red-500 mt-1">{imageError}</p>
              )}
              {images.length > 0 && (
                <div className="mt-3 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                  {images.map((img) => (
                    <div key={img.id} className="relative group rounded-md overflow-hidden border">
                      <img
                        src={img.url}
                        alt="Preview"
                        className="w-full h-24 sm:h-28 md:h-32 object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(img.id)}
                        className="absolute top-1 right-1 text-xs px-2 py-1 bg-black/70 text-white rounded opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Button type="submit" className="w-full">
              Save Listing (Mock)
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
