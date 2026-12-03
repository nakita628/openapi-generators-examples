import { os } from '@orpc/server'
import { WalletTransactionBroadcastEventSchema } from '../components'

export const postWalletTransactionBroadcast = os
  .route({
    method: 'POST',
    path: '/walletTransactionBroadcast',
    tags: ['Wallet Webhooks'],
    summary: 'Wallet transaction broadcast',
    description:
      'Triggered when the `wallet.transaction.broadcast` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(WalletTransactionBroadcastEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
