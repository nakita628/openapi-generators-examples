import { os } from '@orpc/server'
import { WalletTransactionConfirmedEventSchema } from '../components'

export const postWalletTransactionConfirmed = os
  .route({
    method: 'POST',
    path: '/walletTransactionConfirmed',
    tags: ['Wallet Webhooks'],
    summary: 'Wallet transaction confirmed',
    description:
      'Triggered when the `wallet.transaction.confirmed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(WalletTransactionConfirmedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
