import { os } from '@orpc/server'
import { PriceRampUpdatedEventSchema } from '../components'

export const postPriceRampUpdated = os
  .route({
    method: 'POST',
    path: '/price_ramp_updated',
    summary: 'Triggered when a price ramp is updated.',
    successDescription: 'Webhook received successfully',
  })
  .input(PriceRampUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
