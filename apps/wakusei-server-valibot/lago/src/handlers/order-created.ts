import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      webhook_type: v.literal('order.created'),
      object_type: v.literal('order'),
      organization_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier of the organization, created by Lago.'),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      order: OrderObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
