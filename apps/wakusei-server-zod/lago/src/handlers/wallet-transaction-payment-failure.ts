import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      webhook_type: z.literal('wallet_transaction.payment_failure'),
      object_type: z.literal('payment_provider_wallet_transaction_payment_error'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      payment_provider_wallet_transaction_payment_error:
        WalletTransactionPaymentFailureObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
