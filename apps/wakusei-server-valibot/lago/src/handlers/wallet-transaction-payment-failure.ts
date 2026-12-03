import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      webhook_type: v.literal('wallet_transaction.payment_failure'),
      object_type: v.literal('payment_provider_wallet_transaction_payment_error'),
      organization_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier of the organization, created by Lago.'),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      payment_provider_wallet_transaction_payment_error:
        WalletTransactionPaymentFailureObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
