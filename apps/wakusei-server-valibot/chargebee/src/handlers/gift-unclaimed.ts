import { os } from '@orpc/server'
import { GiftUnclaimedEventSchema } from '../components'

export const postGiftUnclaimed = os
  .route({
    method: 'POST',
    path: '/gift_unclaimed',
    summary: 'Triggered when a new gift is unclaimed and is ready to be claimed.',
    description: 'Triggered when a new gift is unclaimed and is ready to be claimed.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(GiftUnclaimedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
