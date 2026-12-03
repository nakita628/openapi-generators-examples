import { os } from '@orpc/server'
import { ItemPriceDeletedEventSchema } from '../components'

export const postItemPriceDeleted = os
  .route({
    method: 'POST',
    path: '/item_price_deleted',
    summary: 'Triggered when an item price is deleted.',
    description: 'Triggered when an item price is deleted.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(ItemPriceDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
