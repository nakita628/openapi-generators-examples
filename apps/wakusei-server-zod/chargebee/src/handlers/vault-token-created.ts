import { os } from '@orpc/server'
import { VaultTokenCreatedEventSchema } from '../components'

export const postVaultTokenCreated = os
  .route({
    method: 'POST',
    path: '/vault_token_created',
    summary: 'Triggered when a vaulted payment method is created for orchestrator vaulting',
    successDescription: 'Webhook received successfully',
  })
  .input(VaultTokenCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
