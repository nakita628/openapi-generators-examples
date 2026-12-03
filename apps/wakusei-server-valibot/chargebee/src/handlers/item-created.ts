import { os } from '@orpc/server'
import { ItemCreatedEventSchema } from '../components'

export const postItemCreated = os
  .route({
    method: 'POST',
    path: '/item_created',
    summary: 'Triggered when an item is created.',
    description: 'Triggered when an item is created.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(ItemCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
