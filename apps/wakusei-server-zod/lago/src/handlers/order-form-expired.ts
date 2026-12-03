import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      webhook_type: z.literal('order_form.expired'),
      object_type: z.literal('order_form'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      order_form: OrderFormObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
