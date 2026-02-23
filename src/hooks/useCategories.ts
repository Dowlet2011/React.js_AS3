import { useQuery } from '@tanstack/react-query'
import client from '../api/client'

export const useCategories = () =>
  useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const { data } = await client.get('/categories')
      return data
    },
    staleTime: 10 * 60 * 1000,
  })
