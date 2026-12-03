import { os } from '@orpc/server'
import { type } from 'arktype'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['System'],
    summary: 'Health Check',
    description: 'Check the health status of the WuKongIM server and cluster',
    successDescription: 'Server is healthy',
  })
  .output(type({ 'status?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
