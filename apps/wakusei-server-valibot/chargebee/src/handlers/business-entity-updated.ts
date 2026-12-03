import { os } from '@orpc/server'
import { BusinessEntityUpdatedEventSchema } from '../components'

export const postBusinessEntityUpdated = os
  .route({
    method: 'POST',
    path: '/business_entity_updated',
    summary: 'Triggered when a business entity is changed',
    description: 'Triggered when a business entity is changed\n',
    successDescription: 'Webhook received successfully',
  })
  .input(BusinessEntityUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
