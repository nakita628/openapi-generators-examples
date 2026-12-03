import { os } from '@orpc/server'

export const getInfo = os
  .route({
    method: 'GET',
    path: '/info',
    tags: ['default'],
    description: 'Info about the hashlookup database',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
