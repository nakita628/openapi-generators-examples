import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListOfOrdersSchema, OrderSchema } from '../components'

export const getOrders = os
  .route({
    method: 'GET',
    path: '/orders',
    summary: 'List `orders`',
    description: 'Gets a paginated list of all `orders`.',
  })
  .input(
    type({
      'orderStatus?': type("'Active' | 'Cancelled' | 'Completed'"),
      'offset?': type('string'),
      'limit?': type('string'),
    }),
  )
  .output(ListOfOrdersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrdersOrderId = os
  .route({
    method: 'GET',
    path: '/orders/{orderId}',
    summary: 'Get an `order`',
    description:
      'Gets the details of a specific `order`, including a paginated list of all its lines.',
  })
  .input(type({ orderId: type('string.uuid') }))
  .output(OrderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
