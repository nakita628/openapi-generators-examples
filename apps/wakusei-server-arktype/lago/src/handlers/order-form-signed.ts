import { os } from '@orpc/server'
import { type } from 'arktype'
import { OrderFormObjectSchema } from '../components'

export const postOrderFormSigned = os
  .route({
    method: 'POST',
    path: '/order_form_signed',
    summary: 'An order form has been marked as signed',
    description:
      'An order form has been marked as signed. An order is created from it in the same transaction, so an `order.created` event follows.\nThis is a premium feature.',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'order_form.signed'",
      object_type: "'order_form'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      order_form: OrderFormObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
