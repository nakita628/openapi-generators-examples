import { os } from '@orpc/server'
import { type } from 'arktype'

export const getMetricsJson = os
  .route({
    method: 'GET',
    path: '/metrics.json',
    tags: ['operations'],
    summary: 'Get current RAM, CPU, Disk & Network usage metrics.',
    description: 'Retrieve the metrics.',
    successDescription: 'Metrics fetched.',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
