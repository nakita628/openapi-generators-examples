import { os } from '@orpc/server'

export const getPersonalCurrentAccounts = os
  .route({
    method: 'GET',
    path: '/personal-current-accounts',
    tags: ['PCA'],
    description: 'Gets a list of all `Personal Current Account` objects.',
    successDescription: 'Successful response with a list of `Personal Current Account` data',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
