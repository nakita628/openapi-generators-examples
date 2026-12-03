import { os } from '@orpc/server'
import { ProductDeletedEventSchema } from '../components'

export const postProductDeleted = os
  .route({
    method: 'POST',
    path: '/product_deleted',
    summary: 'Triggered when a product resource is deleted successfully',
    deprecated: true,
    successDescription: 'Webhook received successfully',
  })
  .input(ProductDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
