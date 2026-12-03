import { os } from '@orpc/server'
import { GiftCancelledEventSchema } from '../components'

export const postGiftCancelled = os
  .route({
    method: 'POST',
    path: '/gift_cancelled',
    summary: 'Triggered when gift is cancelled.',
    description: 'Triggered when gift is cancelled.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(GiftCancelledEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
