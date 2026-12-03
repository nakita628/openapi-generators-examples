import { os } from '@orpc/server'
import { VariantUpdatedEventSchema } from '../components'

export const postVariantUpdated = os
  .route({
    method: 'POST',
    path: '/variant_updated',
    summary: 'Triggered when a product variant resource is updated successfully',
    deprecated: true,
    successDescription: 'Webhook received successfully',
  })
  .input(VariantUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
