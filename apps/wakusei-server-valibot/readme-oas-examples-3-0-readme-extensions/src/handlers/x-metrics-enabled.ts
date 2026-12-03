import { os } from '@orpc/server'

export const postXMetricsEnabled = os
  .route({
    method: 'POST',
    path: '/x-metrics-enabled',
    tags: ['Toggling API Metrics'],
    summary:
      'Disable tracking requests through our API Metrics product with the "x-readme.metrics-enabled" extension',
    description:
      'When `x-readme.metrics-enabled` is set to `false` all requests from the interactive API Explorer will not be tracked for you within our [API Metrics product](https://readme.com/metrics) and you will not see any requests on that operations reference page that may have been logged to API Metrics through one of our many SDKs.\n\nhttps://docs.readme.com/docs/openapi-extensions#disable-api-metrics',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchXMetricsEnabled = os
  .route({
    method: 'PATCH',
    path: '/x-metrics-enabled',
    tags: ['Toggling API Metrics'],
    summary:
      'Disable tracking requests through our API Metrics product with the "x-metrics-enabled" extension',
    description:
      'When `x-metrics-enabled` is set to `false` all requests from the interactive API Explorer will not be tracked for you within our [API Metrics product](https://readme.com/metrics) and you will not see any requests on that operations reference page that may have been logged to API Metrics through one of our many SDKs.\n\nhttps://docs.readme.com/docs/openapi-extensions#disable-api-metrics',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
