import { os } from '@orpc/server'
import { ItemDeletedEventSchema } from '../components'

export const postItemDeleted = os
  .route({
    method: 'POST',
    path: '/item_deleted',
    summary: 'Triggered when an item is deleted.',
    description: 'Triggered when an item is deleted.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(ItemDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
