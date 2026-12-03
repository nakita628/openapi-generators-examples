import { os } from '@orpc/server'
import { type } from 'arktype'
import { WalletTransactionObjectExtendedSchema } from '../components'

export const postWalletTransactionUpdated = os
  .route({
    method: 'POST',
    path: '/wallet_transaction_updated',
    summary: 'A wallet transaction has been updated',
    description: 'A wallet transaction has been updated',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'wallet_transaction.updated'",
      object_type: "'wallet_transaction'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      wallet_transaction: WalletTransactionObjectExtendedSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
