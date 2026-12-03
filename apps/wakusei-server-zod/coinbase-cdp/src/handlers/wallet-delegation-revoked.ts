import { os } from '@orpc/server'
import { WalletDelegationRevokedEventSchema } from '../components'

export const postWalletDelegationRevoked = os
  .route({
    method: 'POST',
    path: '/walletDelegationRevoked',
    tags: ['Wallet Webhooks'],
    summary: 'Wallet delegation revoked',
    description:
      'Triggered when the `wallet.delegation.revoked` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(WalletDelegationRevokedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
