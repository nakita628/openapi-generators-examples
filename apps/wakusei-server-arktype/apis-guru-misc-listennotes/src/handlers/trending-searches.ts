import { os } from '@orpc/server'
import { TrendingSearchesResponseSchema } from '../components'

export const getTrendingSearches = os
  .route({
    method: 'GET',
    path: '/trending_searches',
    tags: ['Search API'],
    summary: 'Fetch trending search terms',
    description: 'Fetch up to 10 most recent trending search terms on the Listen Notes platform.',
  })
  .output(TrendingSearchesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
