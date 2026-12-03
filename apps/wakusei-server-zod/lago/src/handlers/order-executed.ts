import { os } from '@orpc/server'
import * as z from 'zod'
import { OrderObjectSchema } from '../components'

export const postOrderExecuted = os
  .route({
    method: 'POST',
    path: '/order_executed',
    summary: 'An order has been executed',
    description:
      'An order has been carried out, and what it produced is listed in `execution_record`. For an `execute_in_lago` order that means the subscriptions, coupons, wallets or one-off invoice the quote described; an `order_only` order records the mode and the timestamp alone.\nIt is emitted on success only: a failed attempt is rolled back and leaves the order in the `failed` status with the reasons in `execution_record.errors`, without emitting anything.\nThe `billing_snapshot` returned by the REST endpoints is omitted from this payload, being a heavy blob; retrieve the order to get it.\nThis is a premium feature.',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('order.executed'),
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
