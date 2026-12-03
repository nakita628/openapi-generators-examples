import { os } from '@orpc/server'
import {
  AccountHolderBalanceRequestSchema,
  AccountHolderBalanceResponseSchema,
} from '../components'

export const postAccountHolderBalance = os
  .route({
    method: 'POST',
    path: '/accountHolderBalance',
    tags: ['General'],
    summary: 'Get the balances of an account holder',
    description:
      "Returns the account balances of an account holder. An account's balances are organized according by currencies. This mean that an account may have multiple balances: one for each currency.",
    successDescription: 'OK - the request has succeeded.',
  })
  .input(AccountHolderBalanceRequestSchema)
  .output(AccountHolderBalanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
