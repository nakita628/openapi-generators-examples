import { os } from '@orpc/server'
import { PaymentScheduleSchemeDeletedEventSchema } from '../components'

export const postPaymentScheduleSchemeDeleted = os
  .route({
    method: 'POST',
    path: '/payment_schedule_scheme_deleted',
    summary: 'Event triggered when a payment schedule scheme is deleted',
    successDescription: 'Webhook received successfully',
  })
  .input(PaymentScheduleSchemeDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
