import { os } from '@orpc/server'
import { ItemPriceEntitlementsUpdatedEventSchema } from '../components'

export const postItemPriceEntitlementsUpdated = os
  .route({
    method: 'POST',
    path: '/item_price_entitlements_updated',
    summary:
      'One or more `item_price_entitlement`s were added or updated for an `item_price` or a `feature`.',
    description: 'One or more `entitlement`s were added or updated for an `item_price`.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(ItemPriceEntitlementsUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
