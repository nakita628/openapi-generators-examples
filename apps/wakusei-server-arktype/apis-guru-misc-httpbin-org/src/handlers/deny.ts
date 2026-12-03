import { os } from '@orpc/server'

export const getDeny = os
  .route({
    method: 'GET',
    path: '/deny',
    tags: ['Response formats'],
    summary: 'Returns page denied by robots.txt rules.',
    successDescription: 'Denied message',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
