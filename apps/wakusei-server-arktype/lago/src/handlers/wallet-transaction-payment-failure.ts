import { os } from '@orpc/server'
import { type } from 'arktype'
import { WalletTransactionPaymentFailureObjectSchema } from '../components'

export const postWalletTransactionPaymentFailure = os
  .route({
    method: 'POST',
    path: '/wallet_transaction_payment_failure',
    summary: 'A payment attempt for a wallet transaction has failed on a payment provider',
    description: 'A payment attempt for a wallet transaction has failed on a payment provider',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'wallet_transaction.payment_failure'",
      object_type: "'payment_provider_wallet_transaction_payment_error'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      payment_provider_wallet_transaction_payment_error:
        WalletTransactionPaymentFailureObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
