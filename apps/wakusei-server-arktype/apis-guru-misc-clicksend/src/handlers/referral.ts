import { os } from '@orpc/server'

export const getReferralAccounts = os
  .route({
    method: 'GET',
    path: '/referral/accounts',
    tags: ['Referral Accounts'],
    summary: 'Get List of Referral Accounts',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
