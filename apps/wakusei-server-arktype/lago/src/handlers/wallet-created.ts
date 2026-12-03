import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      webhook_type: "'wallet.created'",
      object_type: "'wallet'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      wallet: WalletObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
