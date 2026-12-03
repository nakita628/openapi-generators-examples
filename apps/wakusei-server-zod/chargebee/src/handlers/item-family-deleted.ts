import { os } from '@orpc/server'
import { ItemFamilyDeletedEventSchema } from '../components'

export const postItemFamilyDeleted = os
  .route({
    method: 'POST',
    path: '/item_family_deleted',
    summary: 'Triggered when an item family is deleted.',
    description: 'Triggered when an item family is deleted.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(ItemFamilyDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
