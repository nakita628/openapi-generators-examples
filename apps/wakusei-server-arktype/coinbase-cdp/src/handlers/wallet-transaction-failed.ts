import { os } from '@orpc/server'
import { WalletTransactionFailedEventSchema } from '../components'

export const postWalletTransactionFailed = os
  .route({
    method: 'POST',
    path: '/walletTransactionFailed',
    tags: ['Wallet Webhooks'],
    summary: 'Wallet transaction failed',
    description:
      'Triggered when the `wallet.transaction.failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(WalletTransactionFailedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
