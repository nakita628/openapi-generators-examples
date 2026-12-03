import { os } from '@orpc/server'
import { ItemPriceEntitlementsRemovedEventSchema } from '../components'

export const postItemPriceEntitlementsRemoved = os
  .route({
    method: 'POST',
    path: '/item_price_entitlements_removed',
    summary:
      'One or more `item_price_entitlement`s were removed for an `item_price` or a `feature`.',
    description:
      'One or more `item_price_entitlement`s were removed for an `item_price` or a `feature`.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(ItemPriceEntitlementsRemovedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
