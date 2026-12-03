import { os } from '@orpc/server'

export const getEncodingUtf8 = os
  .route({
    method: 'GET',
    path: '/encoding/utf8',
    tags: ['Response formats'],
    summary: 'Returns a UTF-8 encoded body.',
    successDescription: 'Encoded UTF-8 content.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
