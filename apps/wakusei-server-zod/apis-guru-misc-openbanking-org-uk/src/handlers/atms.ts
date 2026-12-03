import { os } from '@orpc/server'

export const getAtms = os
  .route({
    method: 'GET',
    path: '/atms',
    tags: ['ATM'],
    description: 'Gets a list of all `ATM` objects.',
    successDescription: 'Successful response with a list of `ATM` data',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
