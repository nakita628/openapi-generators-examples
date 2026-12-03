import { os } from '@orpc/server'
import * as z from 'zod'
import { OrderSchema } from '../components'

export const getOrders = os
  .route({
    method: 'GET',
    path: '/orders',
    tags: ['Ecommerce'],
    summary: 'Get order details',
    description: 'Get all the orders',
    successDescription: 'orders fetched successfully',
  })
  .input(
    z.object({
      limit: z.coerce.bigint().pipe(z.int64().max(100n)).default(50n).exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      secondarySortByModifiedAt: z.stringbool().default(false).exactOptional(),
      modifiedSince: z.string().exactOptional(),
      createdSince: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersStatus = os
  .route({
    method: 'POST',
    path: '/orders/status',
    tags: ['Ecommerce'],
    summary: 'Managing the status of the order',
    description: 'Manages the transactional status of the order',
    successStatus: 204,
    successDescription: 'Order Event posted',
  })
  .input(OrderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersStatusBatch = os
  .route({
    method: 'POST',
    path: '/orders/status/batch',
    tags: ['Ecommerce'],
    summary: 'Create orders in batch',
    description: 'Create multiple orders at one time instead of one order at a time',
    successStatus: 202,
    successDescription: 'batch id created',
  })
  .input(
    z.object({
      historical: z
        .boolean()
        .default(true)
        .meta({
          description:
            'Defines whether you want your orders to be considered as live data or as historical data (import of past data, synchronising data). True: orders will not trigger any automation workflows. False: orders will trigger workflows as usual.',
          examples: [true],
        })
        .exactOptional(),
      notifyUrl: z
        .string()
        .meta({
          description: 'Webhook URL to receive the status of the batch request',
          examples: ['https://en.wikipedia.org/wiki/Webhook'],
        })
        .exactOptional(),
      orders: z.array(OrderSchema).meta({ description: 'array of order objects' }),
    }),
  )
  .output(
    z.object({
      batchId: z.number().meta({ description: 'Batch ID of the request', examples: ['1'] }),
      count: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Number of orders', examples: [17655] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
