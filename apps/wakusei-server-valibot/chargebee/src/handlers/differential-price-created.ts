import { os } from '@orpc/server'
import { DifferentialPriceCreatedEventSchema } from '../components'

export const postDifferentialPriceCreated = os
  .route({
    method: 'POST',
    path: '/differential_price_created',
    summary: 'Triggered when a differential price is created.',
    description: 'Triggered when a differential price is created.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(DifferentialPriceCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
