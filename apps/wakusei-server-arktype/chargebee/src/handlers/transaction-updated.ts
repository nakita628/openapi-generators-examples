import { os } from '@orpc/server'
import { TransactionUpdatedEventSchema } from '../components'

export const postTransactionUpdated = os
  .route({
    method: 'POST',
    path: '/transaction_updated',
    summary:
      'Triggered when a transaction is updated. E.g. (1) When a transaction is removed, (2) or when an excess payment is applied on an invoice, (3) or when amount_capturable gets updated.',
    description:
      'Triggered when a transaction is updated. E.g. (1) When a transaction is removed, (2) or when an excess payment is applied on an invoice, (3) or when amount_capturable gets updated.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(TransactionUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
