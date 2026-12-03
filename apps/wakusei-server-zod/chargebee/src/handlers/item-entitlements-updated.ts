import { os } from '@orpc/server'
import { ItemEntitlementsUpdatedEventSchema } from '../components'

export const postItemEntitlementsUpdated = os
  .route({
    method: 'POST',
    path: '/item_entitlements_updated',
    summary: 'One or more `item_entitlement`s were added or updated for an `item` or a `feature`.',
    description: 'One or more `entitlement`s were added or updated for an `item`.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(ItemEntitlementsUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
