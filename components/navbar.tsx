'use client'

import Link from 'next/link'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { useSession, signOut } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import { Search, Heart, User, Plus, Menu, Bell } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { ThemeToggle } from '@/components/theme-toggle'
import { useNotifications } from '@/hooks/use-notifications'

export function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const pathname = usePathname()
  const { data: session } = useSession()
  const { unreadCount } = useNotifications()

  const isActive = (href: string) => {
    if (!pathname) return false
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(href + '/')
  }
  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-primary text-primary-foreground p-2 rounded-lg">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
              </svg>
            </div>
            <span className="text-xl font-bold">BidMarket</span>
          </Link>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="search"
                placeholder="Search for items..."
                className="pl-10 w-full"
              />
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-4">
            <ThemeToggle />
            
            <Link href="/notifications" className="hidden md:block">
              <Button
                variant="ghost"
                size="icon"
                className={isActive('/notifications') ? 'text-primary relative' : 'relative'}
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 inline-flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-red-500 text-[10px] font-medium text-white px-1">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </Button>
            </Link>

            <Link href="/watchlist" className="hidden md:block">
              <Button
                variant="ghost"
                size="icon"
                className={isActive('/watchlist') ? 'text-primary' : ''}
              >
                <Heart className="w-5 h-5" />
              </Button>
            </Link>
            
            <Link href="/sell/dashboard">
              <Button
                className={`gap-2 ${
                  isActive('/sell/dashboard') ? '' : 'opacity-90 hover:opacity-100'
                } ${isActive('/sell/dashboard') ? '' : ''}`}
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Sell</span>
              </Button>
            </Link>

            {session?.user ? (
              <Button
                variant="outline"
                className="gap-2 max-w-[180px] truncate"
                onClick={() => signOut()}
              >
                <User className="w-4 h-4" />
                <span className="hidden sm:inline truncate">
                  {session.user.name || session.user.email}
                </span>
              </Button>
            ) : (
              <Link href="/auth/signin">
                <Button
                  variant={isActive('/auth') ? 'default' : 'outline'}
                  className="gap-2"
                >
                  <User className="w-4 h-4" />
                  <span className="hidden sm:inline">Sign In</span>
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden inline-flex items-center justify-center rounded-md p-2 hover:bg-muted"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
        {/* Mobile menu */}
        {isMobileOpen && (
          <div className="md:hidden border-t mt-2 pt-2 pb-3 space-y-2 bg-background/95 rounded-b-xl shadow-lg animate-in fade-in slide-in-from-top-2">
            <div className="flex flex-col space-y-2">
              <Link href="/notifications" onClick={() => setIsMobileOpen(false)}>
                <Button
                  variant="ghost"
                  className={`w-full justify-start ${
                    isActive('/notifications') ? 'bg-muted font-medium' : ''
                  }`}
                >
                  Notifications
                  {unreadCount > 0 && (
                    <span className="ml-2 inline-flex h-5 min-w-[1.1rem] items-center justify-center rounded-full bg-red-500 text-[10px] font-medium text-white px-1">
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                  )}
                </Button>
              </Link>
              <Link href="/listings" onClick={() => setIsMobileOpen(false)}>
                <Button
                  variant="ghost"
                  className={`w-full justify-start ${
                    isActive('/listings') ? 'bg-muted font-medium' : ''
                  }`}
                >
                  Browse Listings
                </Button>
              </Link>
              <Link href="/watchlist" onClick={() => setIsMobileOpen(false)}>
                <Button
                  variant="ghost"
                  className={`w-full justify-start ${
                    isActive('/watchlist') ? 'bg-muted font-medium' : ''
                  }`}
                >
                  Watchlist
                </Button>
              </Link>
              <Link href="/sell/dashboard" onClick={() => setIsMobileOpen(false)}>
                <Button
                  variant="ghost"
                  className={`w-full justify-start ${
                    isActive('/sell/dashboard') ? 'bg-muted font-medium' : ''
                  }`}
                >
                  Seller Dashboard
                </Button>
              </Link>
              <Link href="/auth/signin" onClick={() => setIsMobileOpen(false)}>
                <Button
                  variant="ghost"
                  className={`w-full justify-start ${
                    isActive('/auth') ? 'bg-muted font-medium' : ''
                  }`}
                >
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
