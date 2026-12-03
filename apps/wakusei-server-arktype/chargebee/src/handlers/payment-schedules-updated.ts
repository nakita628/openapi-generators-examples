import { os } from '@orpc/server'
import { PaymentSchedulesUpdatedEventSchema } from '../components'

export const postPaymentSchedulesUpdated = os
  .route({
    method: 'POST',
    path: '/payment_schedules_updated',
    summary: 'Event triggered when payment schedules are updated.',
    successDescription: 'Webhook received successfully',
  })
  .input(PaymentSchedulesUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
