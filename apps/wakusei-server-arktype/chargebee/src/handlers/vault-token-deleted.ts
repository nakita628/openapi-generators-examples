import { os } from '@orpc/server'
import { VaultTokenDeletedEventSchema } from '../components'

export const postVaultTokenDeleted = os
  .route({
    method: 'POST',
    path: '/vault_token_deleted',
    summary: 'Triggered when a vaulted payment method is soft-deleted from the vault',
    successDescription: 'Webhook received successfully',
  })
  .input(VaultTokenDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
