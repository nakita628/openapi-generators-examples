import { os } from '@orpc/server'

export const getDeflate = os
  .route({
    method: 'GET',
    path: '/deflate',
    tags: ['Response formats'],
    summary: 'Returns Deflate-encoded data.',
    successDescription: 'Defalte-encoded data.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
