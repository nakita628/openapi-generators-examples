import { os } from '@orpc/server'
import * as z from 'zod'

export const postTenantOrdersOrderIdQueriesAttempteddelivery = os
  .route({
    method: 'POST',
    path: '/{tenant}/orders/{orderId}/queries/attempteddelivery',
    tags: ['Attempted Delivery API', 'publicly-accessible'],
    summary: 'Delivery Attempt Failed',
    description:
      "If the customer hasn't answered the door to collect the order, then an attempted delivery event can be created using this endpoint.",
  })
  .input(
    z.object({
      tenant: z.string(),
      orderId: z.string(),
      ReasonCode: z
        .enum(['problem_with_address', 'no_answer'])
        .meta({ description: 'The reason the attempted delivery event was created' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTenantOrdersOrderIdQueriesAttempteddeliveryResolutionRedeliverorder = os
  .route({
    method: 'POST',
    path: '/{tenant}/orders/{orderId}/queries/attempteddelivery/resolution/redeliverorder',
    tags: ['Attempted Delivery API', 'publicly-accessible'],
    summary: 'Request Redelivery of the Order',
    description:
      'If the customer responds, then you can trigger the redelivery of an order through this endpoint',
  })
  .input(
    z.object({
      tenant: z.string(),
      orderId: z.string(),
      NewDueDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Updated due date for delivery of the order' })
        .exactOptional(),
      Status: z
        .enum(['driver_at_address', 'repreparing'])
        .meta({ description: 'The current status of the order' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
