import { os } from '@orpc/server'
import * as z from 'zod'

export const getMetrics = os
  .route({
    method: 'GET',
    path: '/metrics',
    tags: ['App'],
    summary: 'Metrics',
    description:
      '**Access:** Admin role required.\n\nExpose Prometheus metrics endpoint and update metrics with latest stats',
    successDescription: 'Successful Response',
  })
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
