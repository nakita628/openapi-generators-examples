import { os } from '@orpc/server'
import { PaymentSchedulesCancelledEventSchema } from '../components'

export const postPaymentSchedulesCancelled = os
  .route({
    method: 'POST',
    path: '/payment_schedules_cancelled',
    summary:
      'Event triggered when remaining unpaid payment schedules are cancelled for an invoice.',
    successDescription: 'Webhook received successfully',
  })
  .input(PaymentSchedulesCancelledEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
