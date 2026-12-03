import { os } from '@orpc/server'

export const deleteDelete = os
  .route({
    method: 'DELETE',
    path: '/delete',
    tags: ['HTTP Methods'],
    summary: "The request's DELETE parameters.",
    successDescription: "The request's DELETE parameters.",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
