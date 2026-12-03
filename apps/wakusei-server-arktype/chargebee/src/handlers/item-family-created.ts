import { os } from '@orpc/server'
import { ItemFamilyCreatedEventSchema } from '../components'

export const postItemFamilyCreated = os
  .route({
    method: 'POST',
    path: '/item_family_created',
    summary: 'Triggered when an item family is created.',
    description: 'Triggered when an item family is created.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(ItemFamilyCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
