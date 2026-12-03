import { os } from '@orpc/server'

export const getMetrics = os
  .route({
    method: 'GET',
    path: '/metrics',
    tags: ['Stats'],
    summary: 'Get prometheus metrics',
    description:
      'Retrieve metrics on the engine. See https://www.meilisearch.com/docs/learn/experimental/metrics\nCurrently, [the feature is experimental](https://www.meilisearch.com/docs/learn/experimental/overview)\nwhich means it must be enabled.',
    successDescription: 'The metrics of the instance',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
