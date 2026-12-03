import { os } from '@orpc/server'
import { ChargebackInitiatedEventSchema } from '../components'

export const postChargebackInitiated = os
  .route({
    method: 'POST',
    path: '/chargeback_initiated',
    summary: 'Triggered when a chargeback is raised against a payment.',
    successDescription: 'Webhook received successfully',
  })
  .input(ChargebackInitiatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
