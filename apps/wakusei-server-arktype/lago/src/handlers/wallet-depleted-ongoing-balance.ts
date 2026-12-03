import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      webhook_type: "'wallet.depleted_ongoing_balance'",
      object_type: "'wallet'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      wallet: WalletObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
