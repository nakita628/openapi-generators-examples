import { os } from '@orpc/server'

export const getGzip = os
  .route({
    method: 'GET',
    path: '/gzip',
    tags: ['Response formats'],
    summary: 'Returns GZip-encoded data.',
    successDescription: 'GZip-encoded data.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
