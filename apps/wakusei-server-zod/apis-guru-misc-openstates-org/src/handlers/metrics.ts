import { os } from '@orpc/server'
import * as z from 'zod'

export const getMetrics = os
  .route({
    method: 'GET',
    path: '/metrics',
    summary: 'Metrics',
    description: 'Endpoint that serves Prometheus metrics.',
    successDescription: 'Successful Response',
  })
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
