import { os } from '@orpc/server'

export const putPut = os
  .route({
    method: 'PUT',
    path: '/put',
    tags: ['HTTP Methods'],
    summary: "The request's PUT parameters.",
    successDescription: "The request's PUT parameters.",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
