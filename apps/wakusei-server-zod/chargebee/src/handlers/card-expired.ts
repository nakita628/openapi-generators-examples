import { os } from '@orpc/server'
import { CardExpiredEventSchema } from '../components'

export const postCardExpired = os
  .route({
    method: 'POST',
    path: '/card_expired',
    summary: 'Triggered when the card for a customer has expired.',
    description: 'Triggered when the card for a customer has expired.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CardExpiredEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
