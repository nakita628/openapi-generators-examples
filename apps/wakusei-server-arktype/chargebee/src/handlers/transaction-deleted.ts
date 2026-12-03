import { os } from '@orpc/server'
import { TransactionDeletedEventSchema } from '../components'

export const postTransactionDeleted = os
  .route({
    method: 'POST',
    path: '/transaction_deleted',
    summary: 'Triggered when a transaction is deleted.',
    description: 'Triggered when a transaction is deleted.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(TransactionDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
