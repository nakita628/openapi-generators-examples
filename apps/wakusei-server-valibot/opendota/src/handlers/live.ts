import { os } from '@orpc/server'

export const getLive = os
  .route({
    method: 'GET',
    path: '/live',
    tags: ['live'],
    summary: 'GET /live',
    description: 'Get top currently ongoing live games',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
