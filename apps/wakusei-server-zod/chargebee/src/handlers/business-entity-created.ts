import { os } from '@orpc/server'
import { BusinessEntityCreatedEventSchema } from '../components'

export const postBusinessEntityCreated = os
  .route({
    method: 'POST',
    path: '/business_entity_created',
    summary: 'Triggered when a business entity is created',
    description: 'Triggered when a business entity is created\n',
    successDescription: 'Webhook received successfully',
  })
  .input(BusinessEntityCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
