import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOrdersOrderIdFeedbackBuyer = os
  .route({
    method: 'GET',
    path: '/orders/{order_id}/feedback/buyer',
    tags: ['orders'],
    summary: "Feedback details for an order's buyer",
    description: "Feedback details for an order's buyer",
  })
  .input(type({ order_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersOrderIdFeedbackBuyer = os
  .route({
    method: 'POST',
    path: '/orders/{order_id}/feedback/buyer',
    tags: ['orders'],
    summary: "Add feedback about an order's buyer",
    description: "Add feedback about an order's buyer",
    successStatus: 201,
  })
  .input(type({ order_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrdersOrderIdFeedbackSeller = os
  .route({
    method: 'GET',
    path: '/orders/{order_id}/feedback/seller',
    tags: ['orders'],
    summary: "Feedback details for an order's seller",
    description: "Feedback details for an order's seller",
  })
  .input(type({ order_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersOrderIdFeedbackSeller = os
  .route({
    method: 'POST',
    path: '/orders/{order_id}/feedback/seller',
    tags: ['orders'],
    summary: "Add feedback about an order's seller",
    description: "Add feedback about an order's seller",
    successStatus: 201,
  })
  .input(type({ order_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
