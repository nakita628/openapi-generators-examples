import { os } from '@orpc/server'
import { BalanceResponseSchema } from '../components'

export const getBalance = os
  .route({
    method: 'GET',
    path: '/balance',
    tags: ['IBANAPI'],
    summary: 'Get Account Balance',
    description: 'Returns the account balance and expiry',
    successDescription: 'SUCCESS',
  })
  .output(BalanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
