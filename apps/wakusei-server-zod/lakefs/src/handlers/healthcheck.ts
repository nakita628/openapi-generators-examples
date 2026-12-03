import { os } from '@orpc/server'

export const getHealthcheck = os
  .route({
    method: 'GET',
    path: '/healthcheck',
    tags: ['healthCheck'],
    description: 'check that the API server is up and running',
    successStatus: 204,
    successDescription: 'NoContent',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
