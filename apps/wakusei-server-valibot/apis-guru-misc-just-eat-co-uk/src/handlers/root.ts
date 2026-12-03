import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      tenant: v.string(),
      orderId: v.string(),
      ReasonCode: v.optional(
        v.pipe(
          v.picklist(['problem_with_address', 'no_answer']),
          v.description('The reason the attempted delivery event was created'),
        ),
      ),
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
    v.object({
      tenant: v.string(),
      orderId: v.string(),
      NewDueDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Updated due date for delivery of the order'),
        ),
      ),
      Status: v.optional(
        v.pipe(
          v.picklist(['driver_at_address', 'repreparing']),
          v.description('The current status of the order'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
