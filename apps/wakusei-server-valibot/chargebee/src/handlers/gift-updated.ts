import { os } from '@orpc/server'
import { GiftUpdatedEventSchema } from '../components'

export const postGiftUpdated = os
  .route({
    method: 'POST',
    path: '/gift_updated',
    summary: 'Triggered when a gift is updated.',
    description: 'Triggered when a gift is updated.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(GiftUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
