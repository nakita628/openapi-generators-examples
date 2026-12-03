import { os } from '@orpc/server'
import { AttachedItemDeletedEventSchema } from '../components'

export const postAttachedItemDeleted = os
  .route({
    method: 'POST',
    path: '/attached_item_deleted',
    summary: 'Triggered when an attached item is deleted.',
    description: 'Triggered when an attached item is deleted.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(AttachedItemDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
