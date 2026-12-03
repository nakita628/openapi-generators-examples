import { os } from '@orpc/server'

export const getSchema = os
  .route({
    method: 'GET',
    path: '/schema',
    tags: ['schema'],
    summary: 'GET /schema',
    description: 'Get database schema',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
