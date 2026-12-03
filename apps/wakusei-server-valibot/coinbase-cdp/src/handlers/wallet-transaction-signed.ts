import { os } from '@orpc/server'
import { WalletTransactionSignedEventSchema } from '../components'

export const postWalletTransactionSigned = os
  .route({
    method: 'POST',
    path: '/walletTransactionSigned',
    tags: ['Wallet Webhooks'],
    summary: 'Wallet transaction signed',
    description:
      'Triggered when the `wallet.transaction.signed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(WalletTransactionSignedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
