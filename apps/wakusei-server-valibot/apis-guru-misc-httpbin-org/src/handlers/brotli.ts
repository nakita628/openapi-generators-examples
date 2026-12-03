import { os } from '@orpc/server'

export const getBrotli = os
  .route({
    method: 'GET',
    path: '/brotli',
    tags: ['Response formats'],
    summary: 'Returns Brotli-encoded data.',
    successDescription: 'Brotli-encoded data.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
