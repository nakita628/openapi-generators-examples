import { os } from '@orpc/server'
import { PaymentSchedulesCreatedEventSchema } from '../components'

export const postPaymentSchedulesCreated = os
  .route({
    method: 'POST',
    path: '/payment_schedules_created',
    summary: 'Event triggered when payment schedules are created for an invoice.',
    successDescription: 'Webhook received successfully',
  })
  .input(PaymentSchedulesCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
