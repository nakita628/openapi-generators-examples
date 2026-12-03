import { os } from '@orpc/server'
import { StatsSchema } from '../components'

export const getStats = os
  .route({
    method: 'GET',
    path: '/stats',
    tags: ['Stats'],
    summary: 'Get stats of all indexes.',
    description: 'Get stats of all indexes.',
    successDescription: 'The stats of the instance',
  })
  .output(StatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
