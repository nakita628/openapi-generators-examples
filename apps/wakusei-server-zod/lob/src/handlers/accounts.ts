import { os } from '@orpc/server'

export const getAccounts = os
  .route({
    method: 'GET',
    path: '/accounts',
    tags: ['Accounts', 'Lob Credits'],
    summary: 'Get Lob Credits Balance',
    description: "Returns the account's current balance of Lob Credits.",
    successDescription: 'Returns a lob_credits_balance object.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
