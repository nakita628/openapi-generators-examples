import { os } from '@orpc/server'
import { WalletHashSignedEventSchema } from '../components'

export const postWalletHashSigned = os
  .route({
    method: 'POST',
    path: '/walletHashSigned',
    tags: ['Wallet Webhooks'],
    summary: 'Wallet hash signed',
    description:
      'Triggered when the `wallet.hash.signed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(WalletHashSignedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
