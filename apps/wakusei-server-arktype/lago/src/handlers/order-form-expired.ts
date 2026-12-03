import { os } from '@orpc/server'
import { type } from 'arktype'
import { OrderFormObjectSchema } from '../components'

export const postOrderFormExpired = os
  .route({
    method: 'POST',
    path: '/order_form_expired',
    summary: 'An order form has expired',
    description:
      "An order form reached its `expires_at` without being signed, and is no longer actionable. Expiry is detected by an hourly job comparing calendar dates in the customer's timezone, falling back to the billing entity's and then to UTC, so the event is emitted during the day the order form expires rather than at the exact `expires_at` time. It cascades to the quote version the order form was generated from, so a `quote.voided` event with the `cascade_of_expired` reason follows.\nThis is a premium feature.",
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'order_form.expired'",
      object_type: "'order_form'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      order_form: OrderFormObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
