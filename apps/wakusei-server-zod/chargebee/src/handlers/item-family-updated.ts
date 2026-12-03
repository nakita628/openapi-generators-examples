import { os } from '@orpc/server'
import { ItemFamilyUpdatedEventSchema } from '../components'

export const postItemFamilyUpdated = os
  .route({
    method: 'POST',
    path: '/item_family_updated',
    summary: 'Triggered when an item family is updated.',
    description: 'Triggered when an item family is updated.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(ItemFamilyUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
