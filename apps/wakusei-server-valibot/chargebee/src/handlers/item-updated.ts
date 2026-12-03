import { os } from '@orpc/server'
import { ItemUpdatedEventSchema } from '../components'

export const postItemUpdated = os
  .route({
    method: 'POST',
    path: '/item_updated',
    summary: 'Triggered when an item is updated.',
    description: 'Triggered when an item is updated.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(ItemUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
