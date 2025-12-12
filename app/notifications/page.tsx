'use client'

import { useNotifications } from '@/hooks/use-notifications'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function NotificationsPage() {
  const { items, markAllRead, unreadCount } = useNotifications()

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold">Notifications</h1>
          <p className="text-sm text-muted-foreground">
            Bid updates and auction alerts are simulated for now.
          </p>
        </div>
        {items.length > 0 && (
          <Button variant="outline" onClick={markAllRead} disabled={unreadCount === 0}>
            Mark all as read
          </Button>
        )}
      </div>

      {items.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-muted-foreground text-sm">
            No notifications yet.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {items.map((n) => (
            <Card key={n.id} className={!n.read ? 'border-primary/40' : ''}>
              <CardHeader className="pb-2 flex flex-row items-center justify-between gap-4">
                <div>
                  <CardTitle className="text-sm font-medium">
                    {n.type === 'bid' && 'Bid update'}
                    {n.type === 'ending' && 'Auction ending soon'}
                    {n.type === 'system' && 'System'}
                  </CardTitle>
                  <CardDescription>
                    {new Date(n.createdAt).toLocaleString()}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="pt-0 text-sm text-foreground">
                {n.message}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
