import { os } from '@orpc/server'
import { DunningUpdatedEventSchema } from '../components'

export const postDunningUpdated = os
  .route({
    method: 'POST',
    path: '/dunning_updated',
    summary: 'Triggered when dunning is paused for an invoice',
    successDescription: 'Webhook received successfully',
  })
  .input(DunningUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
