import { os } from '@orpc/server'
import { WalletTransactionPendingEventSchema } from '../components'

export const postWalletTransactionPending = os
  .route({
    method: 'POST',
    path: '/walletTransactionPending',
    tags: ['Wallet Webhooks'],
    summary: 'Wallet transaction pending',
    description:
      'Triggered when the `wallet.transaction.pending` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(WalletTransactionPendingEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
