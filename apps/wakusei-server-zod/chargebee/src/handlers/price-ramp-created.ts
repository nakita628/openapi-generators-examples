import { os } from '@orpc/server'
import { PriceRampCreatedEventSchema } from '../components'

export const postPriceRampCreated = os
  .route({
    method: 'POST',
    path: '/price_ramp_created',
    summary: 'Triggered when a price ramp is created.',
    successDescription: 'Webhook received successfully',
  })
  .input(PriceRampCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
