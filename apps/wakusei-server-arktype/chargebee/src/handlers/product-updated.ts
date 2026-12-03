import { os } from '@orpc/server'
import { ProductUpdatedEventSchema } from '../components'

export const postProductUpdated = os
  .route({
    method: 'POST',
    path: '/product_updated',
    summary: 'Triggered when a product resource is updated successfully',
    deprecated: true,
    successDescription: 'Webhook received successfully',
  })
  .input(ProductUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
