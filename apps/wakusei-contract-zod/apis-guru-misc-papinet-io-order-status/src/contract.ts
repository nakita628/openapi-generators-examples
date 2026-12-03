import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ListOfOrdersSchema, OrderSchema } from './components'

export const contract = {
  getOrders: oc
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
    .output(ListOfOrdersSchema),
  getOrdersOrderId: oc
    .route({
      method: 'GET',
      path: '/orders/{orderId}',
      summary: 'Get an `order`',
      description:
        'Gets the details of a specific `order`, including a paginated list of all its lines.',
    })
    .input(z.object({ orderId: z.uuid() }))
    .output(OrderSchema),
}
