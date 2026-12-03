import { os } from '@orpc/server'
import { GiftScheduledEventSchema } from '../components'

export const postGiftScheduled = os
  .route({
    method: 'POST',
    path: '/gift_scheduled',
    summary: 'Triggered when a new gift is created.',
    description: 'Triggered when a new gift is created.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(GiftScheduledEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
