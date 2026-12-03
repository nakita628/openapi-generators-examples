import { os } from '@orpc/server'
import { WalletMessageSignedEventSchema } from '../components'

export const postWalletMessageSigned = os
  .route({
    method: 'POST',
    path: '/walletMessageSigned',
    tags: ['Wallet Webhooks'],
    summary: 'Wallet message signed',
    description:
      'Triggered when the `wallet.message.signed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(WalletMessageSignedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
