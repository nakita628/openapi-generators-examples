import { os } from '@orpc/server'
import { BusinessEntityDeletedEventSchema } from '../components'

export const postBusinessEntityDeleted = os
  .route({
    method: 'POST',
    path: '/business_entity_deleted',
    summary: 'Triggered when a business entity is deleted',
    description: 'Triggered when a business entity is deleted\n',
    successDescription: 'Webhook received successfully',
  })
  .input(BusinessEntityDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
