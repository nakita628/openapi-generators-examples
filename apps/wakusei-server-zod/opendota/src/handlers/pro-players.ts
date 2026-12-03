import { os } from '@orpc/server'

export const getProPlayers = os
  .route({
    method: 'GET',
    path: '/proPlayers',
    tags: ['pro players'],
    summary: 'GET /proPlayers',
    description: 'Get list of pro players',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
