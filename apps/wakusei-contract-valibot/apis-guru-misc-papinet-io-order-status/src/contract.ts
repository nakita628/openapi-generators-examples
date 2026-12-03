import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        orderStatus: v.optional(v.picklist(['Active', 'Cancelled', 'Completed'])),
        offset: v.optional(v.string()),
        limit: v.optional(v.string()),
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
    .input(
      v.object({
        orderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OrderSchema),
}
