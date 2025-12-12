'use client'

import { useEffect, useState } from 'react'

export type NotificationType = 'bid' | 'ending' | 'system'

export interface NotificationItem {
    id: string
    type: NotificationType
    message: string
    createdAt: string
    read: boolean
}

const STORAGE_KEY = 'bidmarket_notifications_v1'

function loadFromStorage(): NotificationItem[] {
    if (typeof window === 'undefined') return []
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY)
        if (!raw) return []
        const parsed = JSON.parse(raw) as NotificationItem[]
        return Array.isArray(parsed) ? parsed : []
    } catch {
        return []
    }
}

function saveToStorage(items: NotificationItem[]) {
    if (typeof window === 'undefined') return
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch { }
}

export function useNotifications() {
    const [items, setItems] = useState<NotificationItem[]>([])

    useEffect(() => {
        setItems(loadFromStorage())
    }, [])

    useEffect(() => {
        if (items.length) {
            saveToStorage(items)
        }
    }, [items])

    const addNotification = (partial: Omit<NotificationItem, 'id' | 'createdAt' | 'read'>) => {
        setItems((prev) => {
            const next: NotificationItem[] = [
                {
                    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
                    createdAt: new Date().toISOString(),
                    read: false,
                    ...partial,
                },
                ...prev,
            ]
            return next
        })
    }

    const markAllRead = () => {
        setItems((prev) => prev.map((n) => ({ ...n, read: true })))
    }

    const unreadCount = items.filter((n) => !n.read).length

    return { items, addNotification, markAllRead, unreadCount }
}
