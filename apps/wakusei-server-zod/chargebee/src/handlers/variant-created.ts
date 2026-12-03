import { os } from '@orpc/server'
import { VariantCreatedEventSchema } from '../components'

export const postVariantCreated = os
  .route({
    method: 'POST',
    path: '/variant_created',
    summary: 'Triggered when a product variant resource is created successfully',
    deprecated: true,
    successDescription: 'Webhook received successfully',
  })
  .input(VariantCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
