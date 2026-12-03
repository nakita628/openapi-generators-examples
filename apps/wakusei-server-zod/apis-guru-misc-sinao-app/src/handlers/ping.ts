import { os } from '@orpc/server'

export const getPing = os
  .route({
    method: 'GET',
    path: '/ping',
    tags: ['hidden'],
    summary: 'Ping server',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
