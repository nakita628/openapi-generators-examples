import { os } from '@orpc/server'
import { PriceRampDeletedEventSchema } from '../components'

export const postPriceRampDeleted = os
  .route({
    method: 'POST',
    path: '/price_ramp_deleted',
    summary: 'Triggered when a price ramp is deleted.',
    successDescription: 'Webhook received successfully',
  })
  .input(PriceRampDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
