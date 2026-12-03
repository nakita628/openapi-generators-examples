import { os } from '@orpc/server'
import { WalletTypedDataSignedEventSchema } from '../components'

export const postWalletTypedDataSigned = os
  .route({
    method: 'POST',
    path: '/walletTypedDataSigned',
    tags: ['Wallet Webhooks'],
    summary: 'Wallet typed data signed',
    description:
      'Triggered when the `wallet.typed_data.signed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(WalletTypedDataSignedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
