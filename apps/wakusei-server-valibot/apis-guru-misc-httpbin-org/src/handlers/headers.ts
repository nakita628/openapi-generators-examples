import { os } from '@orpc/server'

export const getHeaders = os
  .route({
    method: 'GET',
    path: '/headers',
    tags: ['Request inspection'],
    summary: "Return the incoming request's HTTP headers.",
    successDescription: "The request's headers.",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
