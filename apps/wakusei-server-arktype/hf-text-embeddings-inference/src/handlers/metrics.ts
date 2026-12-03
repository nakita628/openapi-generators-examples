import { os } from '@orpc/server'

export const getMetrics = os
  .route({
    method: 'GET',
    path: '/metrics',
    tags: ['Text Embeddings Inference'],
    summary: 'Prometheus metrics scrape endpoint',
    successDescription: 'Prometheus Metrics',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
