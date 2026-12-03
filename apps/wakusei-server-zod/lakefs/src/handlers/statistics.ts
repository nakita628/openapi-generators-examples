import { os } from '@orpc/server'
import { StatsEventsListSchema } from '../components'

export const postStatistics = os
  .route({
    method: 'POST',
    path: '/statistics',
    tags: ['internal'],
    summary: 'post stats events, this endpoint is meant for internal use only',
    successStatus: 204,
    successDescription: 'reported successfully',
  })
  .input(StatsEventsListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
