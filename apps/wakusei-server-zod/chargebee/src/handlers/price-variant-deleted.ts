import { os } from '@orpc/server'
import { PriceVariantDeletedEventSchema } from '../components'

export const postPriceVariantDeleted = os
  .route({
    method: 'POST',
    path: '/price_variant_deleted',
    summary: 'Triggered when a price variant is deleted.',
    description: 'Triggered when a price variant resource is deleted successfully\n',
    successDescription: 'Webhook received successfully',
  })
  .input(PriceVariantDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
