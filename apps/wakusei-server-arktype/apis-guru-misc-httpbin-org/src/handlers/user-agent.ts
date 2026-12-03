import { os } from '@orpc/server'

export const getUserAgent = os
  .route({
    method: 'GET',
    path: '/user-agent',
    tags: ['Request inspection'],
    summary: "Return the incoming requests's User-Agent header.",
    successDescription: "The request's User-Agent header.",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
