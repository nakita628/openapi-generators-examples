import { os } from '@orpc/server'
import { ChargebackLostEventSchema } from '../components'

export const postChargebackLost = os
  .route({
    method: 'POST',
    path: '/chargeback_lost',
    summary:
      "Triggered when a chargeback is resolved in the customer's favour. This can be the first event for a dispute if the gateway reports it as already lost.",
    successDescription: 'Webhook received successfully',
  })
  .input(ChargebackLostEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
