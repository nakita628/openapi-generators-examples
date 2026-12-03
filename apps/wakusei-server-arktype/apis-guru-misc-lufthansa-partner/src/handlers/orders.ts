import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOrdersOrdersOrderIDName = os
  .route({
    method: 'GET',
    path: '/orders/orders/{orderID}/{name}',
    tags: ['Orders'],
    summary: 'Orders',
    description:
      'Retrieve order by ID and optionally name. This service is only accessible for LH privileged partners',
  })
  .input(type({ orderID: type('string'), name: type('string') }))
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
