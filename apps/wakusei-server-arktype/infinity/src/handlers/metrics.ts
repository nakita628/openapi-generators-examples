import { os } from '@orpc/server'
import { type } from 'arktype'

export const getMetrics = os
  .route({
    method: 'GET',
    path: '/metrics',
    summary: 'Metrics',
    description: 'Endpoint that serves Prometheus metrics.',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
