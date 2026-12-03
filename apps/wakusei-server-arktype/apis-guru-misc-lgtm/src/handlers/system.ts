import { os } from '@orpc/server'
import { type } from 'arktype'
import { HealthSchema, MetricSchema, MetricsListSchema } from '../components'

export const getSystemHealth = os
  .route({
    method: 'GET',
    path: '/system/health',
    tags: ['System'],
    summary: "Get a summary of the application's health",
    description:
      'Return an indication of whether the application is working as expected (up) or needs  attention (down). \n\\> The `description` and `details` fields are reported only if the request includes an access token for a user account that has administration rights for this LGTM server.\n',
    successDescription: 'The application is up.',
  })
  .output(HealthSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemMetrics = os
  .route({
    method: 'GET',
    path: '/system/metrics',
    tags: ['System'],
    summary: 'Get the identifiers and descriptions of the usage metrics',
    description:
      'LGTM administrators can use this endpoint to list the usage metrics that are available to download.\n',
    successDescription: 'The metric identifiers and descriptions are returned.',
  })
  .output(MetricsListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemMetricsMetricId = os
  .route({
    method: 'GET',
    path: '/system/metrics/{metric-id}',
    tags: ['System'],
    summary: 'Get the computed values of the specified metric',
    description:
      'LGTM administrators can download usage data using this endpoint. The response includes up to 1000 values for the specified metric and reports the date-time that each value was calculated. There is normally one value per day.\n',
    successDescription: 'Success. Requested data returned.',
  })
  .input(type({ 'metric-id': type('string') }))
  .output(MetricSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
