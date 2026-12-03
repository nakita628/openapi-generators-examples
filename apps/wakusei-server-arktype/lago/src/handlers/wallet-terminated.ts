import { os } from '@orpc/server'
import { type } from 'arktype'
import { WalletObjectSchema } from '../components'

export const postWalletTerminated = os
  .route({
    method: 'POST',
    path: '/wallet_terminated',
    summary: 'A wallet has been terminated',
    description: 'A wallet has been terminated',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'wallet.terminated'",
      object_type: "'wallet'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      wallet: WalletObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
