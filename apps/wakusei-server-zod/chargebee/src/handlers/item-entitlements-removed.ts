import { os } from '@orpc/server'
import { ItemEntitlementsRemovedEventSchema } from '../components'

export const postItemEntitlementsRemoved = os
  .route({
    method: 'POST',
    path: '/item_entitlements_removed',
    summary: 'One or more `item_entitlement`s were removed for an `item` or a `feature`.',
    description: 'One or more `item_entitlement`s were removed for an `item` or a `feature`.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(ItemEntitlementsRemovedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
