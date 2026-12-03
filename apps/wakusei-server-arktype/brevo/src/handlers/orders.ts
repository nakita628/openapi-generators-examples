import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': type("'asc' | 'desc'"),
      'secondarySortByModifiedAt?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'modifiedSince?': type('string'),
      'createdSince?': type('string'),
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
    type({
      'historical?': type('boolean').describe(
        'Defines whether you want your orders to be considered as live data or as historical data (import of past data, synchronising data). True: orders will not trigger any automation workflows. False: orders will trigger workflows as usual.',
      ),
      'notifyUrl?': type('string').describe(
        'Webhook URL to receive the status of the batch request',
      ),
      orders: type(OrderSchema).array().describe('array of order objects'),
    }),
  )
  .output(
    type({
      batchId: type('number').describe('Batch ID of the request'),
      'count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of orders'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
