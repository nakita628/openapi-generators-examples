import { os } from '@orpc/server'
import { WalletActivityDetectedEventSchema } from '../components'

export const postWalletActivityDetected = os
  .route({
    method: 'POST',
    path: '/walletActivityDetected',
    tags: ['Onchain Data'],
    summary: 'Wallet activity detected',
    description:
      'Triggered when the `wallet.activity.detected` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(WalletActivityDetectedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
