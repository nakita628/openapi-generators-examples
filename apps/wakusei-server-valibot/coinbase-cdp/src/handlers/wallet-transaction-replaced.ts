import { os } from '@orpc/server'
import { WalletTransactionReplacedEventSchema } from '../components'

export const postWalletTransactionReplaced = os
  .route({
    method: 'POST',
    path: '/walletTransactionReplaced',
    tags: ['Wallet Webhooks'],
    summary: 'Wallet transaction replaced',
    description:
      'Triggered when the `wallet.transaction.replaced` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(WalletTransactionReplacedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
