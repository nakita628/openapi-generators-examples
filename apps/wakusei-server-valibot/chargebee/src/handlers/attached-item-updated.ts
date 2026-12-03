import { os } from '@orpc/server'
import { AttachedItemUpdatedEventSchema } from '../components'

export const postAttachedItemUpdated = os
  .route({
    method: 'POST',
    path: '/attached_item_updated',
    summary: 'Triggered when an attached item is updated.',
    description: 'Triggered when an attached item is updated.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(AttachedItemUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
