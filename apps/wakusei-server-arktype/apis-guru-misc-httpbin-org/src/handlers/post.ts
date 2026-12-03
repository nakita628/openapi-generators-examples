import { os } from '@orpc/server'

export const postPost = os
  .route({
    method: 'POST',
    path: '/post',
    tags: ['HTTP Methods'],
    summary: "The request's POST parameters.",
    successDescription: "The request's POST parameters.",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
