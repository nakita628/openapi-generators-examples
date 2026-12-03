import { os } from '@orpc/server'
import { type } from 'arktype'
import { OrderSchema } from '../components'

export const getStoreInventory = os
  .route({
    method: 'GET',
    path: '/store/inventory',
    tags: ['store'],
    summary: 'Returns pet inventories by status',
    description: 'Returns a map of status codes to quantities',
    successDescription: 'successful operation',
  })
  .output(type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoreOrder = os
  .route({
    method: 'POST',
    path: '/store/order',
    tags: ['store'],
    summary: 'Place an order for a pet',
    successDescription: 'successful operation',
  })
  .input(OrderSchema)
  .output(OrderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreOrderOrderId = os
  .route({
    method: 'GET',
    path: '/store/order/{orderId}',
    tags: ['store'],
    summary: 'Find purchase order by ID',
    description:
      'For valid response try integer IDs with value >= 1 and <= 10. Other values will generated exceptions',
    successDescription: 'successful operation',
  })
  .input(
    type({
      orderId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 10n || ctx.mustBe('at most 10')),
    }),
  )
  .output(OrderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStoreOrderOrderId = os
  .route({
    method: 'DELETE',
    path: '/store/order/{orderId}',
    tags: ['store'],
    summary: 'Delete purchase order by ID',
    description:
      'For valid response try integer IDs with positive integer value. Negative or non-integer values will generate API errors',
    successStatus: 204,
  })
  .input(
    type({
      orderId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
