import { os } from '@orpc/server'
import { WalletDelegationCreatedEventSchema } from '../components'

export const postWalletDelegationCreated = os
  .route({
    method: 'POST',
    path: '/walletDelegationCreated',
    tags: ['Wallet Webhooks'],
    summary: 'Wallet delegation created',
    description:
      'Triggered when the `wallet.delegation.created` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(WalletDelegationCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
