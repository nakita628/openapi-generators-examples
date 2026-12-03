import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      webhook_type: z.literal('order_form.voided'),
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
