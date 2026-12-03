import { os } from '@orpc/server'
import * as z from 'zod'
import { ListOfOrdersSchema, OrderSchema } from '../components'

export const getOrders = os
  .route({
    method: 'GET',
    path: '/orders',
    summary: 'List `orders`',
    description: 'Gets a paginated list of all `orders`.',
  })
  .input(
    z.object({
      orderStatus: z.enum(['Active', 'Cancelled', 'Completed']).exactOptional(),
      offset: z.string().exactOptional(),
      limit: z.string().exactOptional(),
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
  .input(z.object({ orderId: z.uuid() }))
  .output(OrderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
