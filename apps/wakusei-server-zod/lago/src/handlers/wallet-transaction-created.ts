import { os } from '@orpc/server'
import * as z from 'zod'
import { WalletTransactionObjectExtendedSchema } from '../components'

export const postWalletTransactionCreated = os
  .route({
    method: 'POST',
    path: '/wallet_transaction_created',
    summary: 'A new wallet transaction has been created',
    description: 'A new wallet transaction has been created',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('wallet_transaction.created'),
      object_type: z.literal('wallet_transaction'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      wallet_transaction: WalletTransactionObjectExtendedSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
