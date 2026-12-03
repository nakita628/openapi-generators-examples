import { os } from '@orpc/server'
import { GiftClaimedEventSchema } from '../components'

export const postGiftClaimed = os
  .route({
    method: 'POST',
    path: '/gift_claimed',
    summary: 'Triggered when a gift is claimed.',
    description: 'Triggered when a gift is claimed.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(GiftClaimedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
