import { os } from '@orpc/server'
import * as z from 'zod'
import { WalletObjectSchema } from '../components'

export const postWalletDepletedOngoingBalance = os
  .route({
    method: 'POST',
    path: '/wallet_depleted_ongoing_balance',
    summary: 'The balance of a wallet has been depleted',
    description: 'The balance of a wallet has been depleted',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('wallet.depleted_ongoing_balance'),
      object_type: z.literal('wallet'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      wallet: WalletObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
