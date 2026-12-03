import { os } from '@orpc/server'
import { ItemPriceCreatedEventSchema } from '../components'

export const postItemPriceCreated = os
  .route({
    method: 'POST',
    path: '/item_price_created',
    summary: 'Triggered when an item price is created.',
    description: 'Triggered when an item price is created.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(ItemPriceCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
