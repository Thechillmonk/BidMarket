'use client'

import { useEffect, useState } from 'react'

const STORAGE_KEY = 'bidmarket_listing_overrides'

export interface ListingOverride {
    title?: string
    currentPrice?: number
}

type OverridesMap = Record<string, ListingOverride>

function readOverrides(): OverridesMap {
    if (typeof window === 'undefined') return {}
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY)
        if (!raw) return {}
        const parsed = JSON.parse(raw)
        return parsed && typeof parsed === 'object' ? (parsed as OverridesMap) : {}
    } catch {
        return {}
    }
}

function writeOverrides(overrides: OverridesMap) {
    if (typeof window === 'undefined') return
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides))
    } catch {
        // ignore
    }
}

export function useListingOverrides() {
    const [overrides, setOverrides] = useState<OverridesMap>({})

    useEffect(() => {
        setOverrides(readOverrides())
    }, [])

    const getOverride = (id: string): ListingOverride | undefined => overrides[id]

    const saveOverride = (id: string, data: ListingOverride) => {
        setOverrides((prev) => {
            const next = { ...prev, [id]: { ...prev[id], ...data } }
            writeOverrides(next)
            return next
        })
    }

    return {
        overrides,
        getOverride,
        saveOverride,
    }
}
