import { os } from '@orpc/server'

export const getBusinessCurrentAccounts = os
  .route({
    method: 'GET',
    path: '/business-current-accounts',
    tags: ['BCA'],
    description: 'Gets a list of all `Branch Current Account` objects.',
    successDescription: 'Successful response with a list of `Branch Current Account` data',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
