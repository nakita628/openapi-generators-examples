import { os } from '@orpc/server'
import { OmnichannelOneTimeOrderCreatedEventSchema } from '../components'

export const postOmnichannelOneTimeOrderCreated = os
  .route({
    method: 'POST',
    path: '/omnichannel_one_time_order_created',
    summary: 'Triggered when an omnichannel one time order is created',
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelOneTimeOrderCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
