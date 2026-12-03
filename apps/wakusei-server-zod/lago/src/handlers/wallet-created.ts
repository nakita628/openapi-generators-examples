import { os } from '@orpc/server'
import * as z from 'zod'
import { WalletObjectSchema } from '../components'

export const postWalletCreated = os
  .route({
    method: 'POST',
    path: '/wallet_created',
    summary: 'A new wallet has been created',
    description: 'A new wallet has been created',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('wallet.created'),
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
