import { os } from '@orpc/server'
import * as v from 'valibot'

export const getOrdersOrderIdFeedbackBuyer = os
  .route({
    method: 'GET',
    path: '/orders/{order_id}/feedback/buyer',
    tags: ['orders'],
    summary: "Feedback details for an order's buyer",
    description: "Feedback details for an order's buyer",
  })
  .input(v.object({ order_id: v.string() }))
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
  .input(v.object({ order_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrdersOrderIdFeedbackSeller = os
  .route({
    method: 'GET',
    path: '/orders/{order_id}/feedback/seller',
    tags: ['orders'],
    summary: "Feedback details for an order's seller",
    description: "Feedback details for an order's seller",
  })
  .input(v.object({ order_id: v.string() }))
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
  .input(v.object({ order_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
