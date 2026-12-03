import { os } from '@orpc/server'
import { DifferentialPriceUpdatedEventSchema } from '../components'

export const postDifferentialPriceUpdated = os
  .route({
    method: 'POST',
    path: '/differential_price_updated',
    summary: 'Triggered when a differential price is updated.',
    description: 'Triggered when a differential price is updated.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(DifferentialPriceUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
