import { os } from '@orpc/server'
import { type } from 'arktype'
import { OrderFormObjectSchema } from '../components'

export const postOrderFormVoided = os
  .route({
    method: 'POST',
    path: '/order_form_voided',
    summary: 'An order form has been voided',
    description:
      'An order form has been voided before being signed. It cascades to the quote version the order form was generated from, so a `quote.voided` event with the `cascade_of_voided` reason follows.\nThis is a premium feature.',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'order_form.voided'",
      object_type: "'order_form'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      order_form: OrderFormObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
