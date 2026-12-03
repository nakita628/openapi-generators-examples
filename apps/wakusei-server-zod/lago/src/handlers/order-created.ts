import { os } from '@orpc/server'
import * as z from 'zod'
import { OrderObjectSchema } from '../components'

export const postOrderCreated = os
  .route({
    method: 'POST',
    path: '/order_created',
    summary: 'An order has been created from a signed order form',
    description:
      'An order has been created from a signed order form. It always follows an `order_form.signed` event, emitted in the same transaction.\nThe `billing_snapshot` returned by the REST endpoints is omitted from this payload, being a heavy blob; retrieve the order to get it.\nThis is a premium feature.',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('order.created'),
      object_type: z.literal('order'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      order: OrderObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
