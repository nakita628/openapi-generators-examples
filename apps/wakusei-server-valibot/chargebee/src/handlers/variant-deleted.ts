import { os } from '@orpc/server'
import { VariantDeletedEventSchema } from '../components'

export const postVariantDeleted = os
  .route({
    method: 'POST',
    path: '/variant_deleted',
    summary: 'Triggered when a product variant resource is deleted successfully',
    deprecated: true,
    successDescription: 'Webhook received successfully',
  })
  .input(VariantDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
