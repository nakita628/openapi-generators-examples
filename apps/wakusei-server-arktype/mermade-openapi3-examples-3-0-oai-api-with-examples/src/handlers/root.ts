import { os } from '@orpc/server'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    summary: 'List API versions',
    successDescription: '200 response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
