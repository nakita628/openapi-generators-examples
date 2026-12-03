import { os } from '@orpc/server'
import { ChargebackWonEventSchema } from '../components'

export const postChargebackWon = os
  .route({
    method: 'POST',
    path: '/chargeback_won',
    summary:
      "Triggered when a chargeback is resolved in the merchant's favour. This can be the first event for a dispute if the gateway reports it as already won.",
    successDescription: 'Webhook received successfully',
  })
  .input(ChargebackWonEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
