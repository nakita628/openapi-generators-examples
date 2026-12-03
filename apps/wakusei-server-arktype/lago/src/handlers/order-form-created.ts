import { os } from '@orpc/server'
import { type } from 'arktype'
import { OrderFormObjectSchema } from '../components'

export const postOrderFormCreated = os
  .route({
    method: 'POST',
    path: '/order_form_created',
    summary: 'An order form has been generated from an approved quote',
    description:
      "An order form has been generated from an approved quote version, and is now waiting for the customer's signature. It always follows a `quote.approved` event, emitted in the same transaction.\nThis is a premium feature.",
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'order_form.created'",
      object_type: "'order_form'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      order_form: OrderFormObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
