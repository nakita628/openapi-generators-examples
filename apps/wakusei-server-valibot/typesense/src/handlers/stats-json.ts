import { os } from '@orpc/server'
import { APIStatsResponseSchema } from '../components'

export const getStatsJson = os
  .route({
    method: 'GET',
    path: '/stats.json',
    tags: ['operations'],
    summary: 'Get stats about API endpoints.',
    description: 'Retrieve the stats about API endpoints.',
    successDescription: 'Stats fetched.',
  })
  .output(APIStatsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
