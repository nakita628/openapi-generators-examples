import { os } from '@orpc/server'
import { ProductCreatedEventSchema } from '../components'

export const postProductCreated = os
  .route({
    method: 'POST',
    path: '/product_created',
    summary: 'Triggered when a product resource is created successfully',
    deprecated: true,
    successDescription: 'Webhook received successfully',
  })
  .input(ProductCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
