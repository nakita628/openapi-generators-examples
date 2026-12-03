import { os } from '@orpc/server'
import { OmnichannelOneTimeOrderItemCancelledEventSchema } from '../components'

export const postOmnichannelOneTimeOrderItemCancelled = os
  .route({
    method: 'POST',
    path: '/omnichannel_one_time_order_item_cancelled',
    summary: 'Triggered when an omnichannel one time order item is cancelled',
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelOneTimeOrderItemCancelledEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
