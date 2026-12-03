import { os } from '@orpc/server'

export const getUser = os
  .route({
    method: 'GET',
    path: '/user',
    tags: ['Users'],
    summary: 'Get info about the current user',
    successDescription: 'success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
