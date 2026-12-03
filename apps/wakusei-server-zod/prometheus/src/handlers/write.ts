import { os } from '@orpc/server'

export const postWrite = os
  .route({
    method: 'POST',
    path: '/write',
    tags: ['remote'],
    summary: 'Remote write endpoint',
    description:
      'Prometheus remote write endpoint for sending metrics. Accepts Protocol Buffer encoded write requests.',
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
