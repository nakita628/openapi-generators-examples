import { os } from '@orpc/server'
import { PriceVariantUpdatedEventSchema } from '../components'

export const postPriceVariantUpdated = os
  .route({
    method: 'POST',
    path: '/price_variant_updated',
    summary: 'Triggered when a price variant is updated.',
    description: 'Triggered when a price variant resource is updated successfully\n',
    successDescription: 'Webhook received successfully',
  })
  .input(PriceVariantUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
