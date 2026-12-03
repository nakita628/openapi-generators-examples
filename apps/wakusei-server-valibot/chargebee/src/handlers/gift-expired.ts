import { os } from '@orpc/server'
import { GiftExpiredEventSchema } from '../components'

export const postGiftExpired = os
  .route({
    method: 'POST',
    path: '/gift_expired',
    summary: 'Triggered when a gift expires.',
    description: 'Triggered when a gift expires.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(GiftExpiredEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
