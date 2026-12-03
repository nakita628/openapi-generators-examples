import { os } from '@orpc/server'

export const getBearer = os
  .route({
    method: 'GET',
    path: '/bearer',
    tags: ['Auth'],
    summary: 'Prompts the user for authorization using bearer authentication.',
    successDescription: 'Sucessful authentication.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
