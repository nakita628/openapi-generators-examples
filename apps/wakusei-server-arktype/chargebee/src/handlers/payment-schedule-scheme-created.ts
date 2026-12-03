import { os } from '@orpc/server'
import { PaymentScheduleSchemeCreatedEventSchema } from '../components'

export const postPaymentScheduleSchemeCreated = os
  .route({
    method: 'POST',
    path: '/payment_schedule_scheme_created',
    summary: 'Event triggered when a new payment schedule scheme is created',
    successDescription: 'Webhook received successfully',
  })
  .input(PaymentScheduleSchemeCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
