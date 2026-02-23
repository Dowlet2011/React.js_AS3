import { useQuery } from '@tanstack/react-query'
import client from '../api/client'
import type { Product } from '../types'

export const useSearch = (query: string) =>
    useQuery<Product[]>({
        queryKey: ['search', query],
        queryFn: async () => {
            if (!query.trim()) return []
            const q = encodeURIComponent(query)

            const [en, tm, ru] = await Promise.all([
                client.get(`/products?title_like=${q}`),
                client.get(`/products?title_tm_like=${q}`),
                client.get(`/products?title_ru_like=${q}`),
            ])

            const combined = [...en.data, ...tm.data, ...ru.data]
            const unique = combined.filter(
                (p, i, arr) => arr.findIndex((x) => x.id === p.id) === i
            )
            return unique
        },
        enabled: query.trim().length > 0,
        staleTime: 2 * 60 * 1000,
    })