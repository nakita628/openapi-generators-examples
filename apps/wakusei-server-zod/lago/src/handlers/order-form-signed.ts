import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      webhook_type: z.literal('order_form.signed'),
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
