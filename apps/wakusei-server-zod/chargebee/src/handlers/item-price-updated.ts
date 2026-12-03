import { os } from '@orpc/server'
import { ItemPriceUpdatedEventSchema } from '../components'

export const postItemPriceUpdated = os
  .route({
    method: 'POST',
    path: '/item_price_updated',
    summary: 'Triggered when an item price is updated.',
    description: 'Triggered when an item price is updated.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(ItemPriceUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
