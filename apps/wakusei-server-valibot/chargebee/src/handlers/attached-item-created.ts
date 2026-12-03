import { os } from '@orpc/server'
import { AttachedItemCreatedEventSchema } from '../components'

export const postAttachedItemCreated = os
  .route({
    method: 'POST',
    path: '/attached_item_created',
    summary: 'Triggered when an attached item is created.',
    description: 'Triggered when an attached item is created.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(AttachedItemCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
