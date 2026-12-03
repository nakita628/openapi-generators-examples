import { os } from '@orpc/server'
import * as v from 'valibot'

export const getMetrics = os
  .route({
    method: 'GET',
    path: '/metrics',
    summary: 'Metrics',
    description: 'Endpoint that serves Prometheus metrics.',
    successDescription: 'Successful Response',
  })
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
