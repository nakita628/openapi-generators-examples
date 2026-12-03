import { os } from '@orpc/server'
import { TransactionCreatedEventSchema } from '../components'

export const postTransactionCreated = os
  .route({
    method: 'POST',
    path: '/transaction_created',
    summary: 'Triggered when a transaction is recorded.',
    description: 'Triggered when a transaction is recorded.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(TransactionCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
