import { os } from '@orpc/server'
import { WalletTransactionCreatedEventSchema } from '../components'

export const postWalletTransactionCreated = os
  .route({
    method: 'POST',
    path: '/walletTransactionCreated',
    tags: ['Wallet Webhooks'],
    summary: 'Wallet transaction created',
    description:
      'Triggered when the `wallet.transaction.created` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(WalletTransactionCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
