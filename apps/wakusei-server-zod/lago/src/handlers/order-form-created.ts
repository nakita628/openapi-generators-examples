import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      webhook_type: z.literal('order_form.created'),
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
