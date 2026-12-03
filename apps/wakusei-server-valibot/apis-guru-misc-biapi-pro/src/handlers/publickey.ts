import { os } from '@orpc/server'

export const getPublickey = os
  .route({
    method: 'GET',
    path: '/publickey',
    tags: ['Administration'],
    summary: 'Get public encryption key of the API.',
    successDescription: 'standard HTTP response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
