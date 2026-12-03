import { os } from '@orpc/server'

export const postRead = os
  .route({
    method: 'POST',
    path: '/read',
    tags: ['remote'],
    summary: 'Remote read endpoint',
    description:
      'Prometheus remote read endpoint for federated queries. Accepts and returns Protocol Buffer encoded data.',
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
