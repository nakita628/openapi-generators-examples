import { os } from '@orpc/server'
import { WalletActivityMultiEventSchema } from '../components'

export const postWalletActivityMulti = os
  .route({
    method: 'POST',
    path: '/walletActivityMulti',
    tags: ['Onchain Data'],
    summary: 'Wallet activity multi',
    description:
      'Triggered when the `wallet.activity.multi` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(WalletActivityMultiEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
