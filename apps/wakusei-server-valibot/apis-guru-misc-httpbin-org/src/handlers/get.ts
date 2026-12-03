import { os } from '@orpc/server'

export const getGet = os
  .route({
    method: 'GET',
    path: '/get',
    tags: ['HTTP Methods'],
    summary: "The request's query parameters.",
    successDescription: "The request's query parameters.",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
