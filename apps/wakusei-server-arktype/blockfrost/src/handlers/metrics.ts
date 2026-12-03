import { os } from '@orpc/server'
import { MetricsEndpointsSchema, MetricsSchema } from '../components'

export const getMetrics = os
  .route({
    method: 'GET',
    path: '/metrics',
    tags: ['Metrics'],
    summary: 'Blockfrost usage metrics',
    description: 'History of your Blockfrost usage metrics in the past 30 days.',
    successDescription: 'Return the last 30 days of metrics',
  })
  .output(MetricsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsEndpoints = os
  .route({
    method: 'GET',
    path: '/metrics/endpoints',
    tags: ['Metrics'],
    summary: 'Blockfrost endpoint usage metrics',
    description: 'History of your Blockfrost usage metrics per endpoint in the past 30 days.\n',
    successDescription: 'Return the last 30 days of metrics',
  })
  .output(MetricsEndpointsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
