'use client'

import { useEffect, useState } from 'react'

const STORAGE_KEY = 'bidmarket_watchlist'

function readFromStorage(): string[] {
    if (typeof window === 'undefined') return []
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY)
        if (!raw) return []
        const parsed = JSON.parse(raw)
        return Array.isArray(parsed) ? (parsed as string[]) : []
    } catch {
        return []
    }
}

function writeToStorage(ids: string[]) {
    if (typeof window === 'undefined') return
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
    } catch {
        // ignore
    }
}

export function useWatchlist() {
    const [ids, setIds] = useState<string[]>([])

    useEffect(() => {
        setIds(readFromStorage())
    }, [])

    const toggle = (id: string) => {
        setIds((prev) => {
            const exists = prev.includes(id)
            const next = exists ? prev.filter((x) => x !== id) : [...prev, id]
            writeToStorage(next)
            return next
        })
    }

    const isWatched = (id: string) => ids.includes(id)

    return {
        ids,
        isWatched,
        toggle,
    }
}
