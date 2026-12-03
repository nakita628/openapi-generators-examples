import { os } from '@orpc/server'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['schema'],
    summary: 'Get API definition',
    description: 'Get API definition',
    successDescription: 'Metadata response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
