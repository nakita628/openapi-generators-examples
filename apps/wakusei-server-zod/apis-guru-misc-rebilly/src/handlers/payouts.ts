import { os } from '@orpc/server'
import { PayoutRequestSchema, TransactionSchema } from '../components'

export const postPayouts = os
  .route({
    method: 'POST',
    path: '/payouts',
    tags: ['Transactions'],
    summary: 'Create a credit transaction',
    description: 'Create a transaction of type `credit`.\n',
    successStatus: 201,
    successDescription: 'Transaction was created.',
  })
  .input(PayoutRequestSchema)
  .output(TransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
