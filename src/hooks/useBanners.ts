import { useQuery } from '@tanstack/react-query'
import client from '../api/client'
import type { Banner } from '../types'

export const useBanners = () =>
  useQuery<Banner[]>({
    queryKey: ['banners'],
    queryFn: async () => {
      const { data } = await client.get('/banners')
      return data
    },
    staleTime: 10 * 60 * 1000,
  })