import { os } from '@orpc/server'

export const getHtml = os
  .route({
    method: 'GET',
    path: '/html',
    tags: ['Response formats'],
    summary: 'Returns a simple HTML document.',
    successDescription: 'An HTML page.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
