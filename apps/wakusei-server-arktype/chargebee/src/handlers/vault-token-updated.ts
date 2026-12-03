import { os } from '@orpc/server'
import { VaultTokenUpdatedEventSchema } from '../components'

export const postVaultTokenUpdated = os
  .route({
    method: 'POST',
    path: '/vault_token_updated',
    summary: 'Triggered when a vaulted payment method row is updated',
    successDescription: 'Webhook received successfully',
  })
  .input(VaultTokenUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
