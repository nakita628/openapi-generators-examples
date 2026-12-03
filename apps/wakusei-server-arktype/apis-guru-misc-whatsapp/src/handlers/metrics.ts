import { os } from '@orpc/server'
import { type } from 'arktype'

export const getMetrics = os
  .route({
    method: 'GET',
    path: '/metrics',
    tags: ['Health'],
    summary: 'Get-Metrics (since v2.21.3)',
  })
  .input(type({ 'format?': type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
