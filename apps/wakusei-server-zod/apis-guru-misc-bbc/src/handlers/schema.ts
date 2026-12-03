import { os } from '@orpc/server'

export const getSchema = os
  .route({
    method: 'GET',
    path: '/schema',
    tags: ['schema'],
    summary: 'Get Schema definition',
    description: 'Get Schema definition',
    successDescription: 'Metadata response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
