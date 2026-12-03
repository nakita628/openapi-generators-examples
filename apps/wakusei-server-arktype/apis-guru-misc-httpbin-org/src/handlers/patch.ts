import { os } from '@orpc/server'

export const patchPatch = os
  .route({
    method: 'PATCH',
    path: '/patch',
    tags: ['HTTP Methods'],
    summary: "The request's PATCH parameters.",
    successDescription: "The request's PATCH parameters.",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
