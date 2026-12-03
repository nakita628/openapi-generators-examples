import { os } from '@orpc/server'

export const getBranches = os
  .route({
    method: 'GET',
    path: '/branches',
    tags: ['Branch'],
    description: 'Gets a list of all `Branch` objects.',
    successDescription: 'Successful response with a list of `Branch` data',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
