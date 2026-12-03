import { os } from '@orpc/server'
import { PayoutAccountHolderRequestSchema, PayoutAccountHolderResponseSchema } from '../components'

export const postPayoutAccountHolder = os
  .route({
    method: 'POST',
    path: '/payoutAccountHolder',
    tags: ['General'],
    summary: 'Pay out from an account to the account holder',
    description:
      'Pays out a specified amount from an account to the bank account of account holder.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(PayoutAccountHolderRequestSchema)
  .output(PayoutAccountHolderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
