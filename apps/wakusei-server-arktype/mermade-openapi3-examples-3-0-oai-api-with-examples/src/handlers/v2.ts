import { os } from '@orpc/server'

export const getV2 = os
  .route({
    method: 'GET',
    path: '/v2',
    summary: 'Show API version details',
    successDescription: '200 response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
