import { os } from '@orpc/server'
import { PriceVariantCreatedEventSchema } from '../components'

export const postPriceVariantCreated = os
  .route({
    method: 'POST',
    path: '/price_variant_created',
    summary: 'Triggered when a price variant is created.',
    description: 'Triggered when a price variant resource is created successfully\n',
    successDescription: 'Webhook received successfully',
  })
  .input(PriceVariantCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
