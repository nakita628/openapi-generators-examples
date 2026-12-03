import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CancelOrderOutputSchema,
  CreateOrderOutputSchema,
  GetOrderOutputSchema,
  LineItemRequestSchema,
} from '../components'

export const postOrdersOrderIdCancel = os
  .route({
    method: 'POST',
    path: '/orders/{OrderId}/cancel',
    description: 'Cancels the specified order for an Outpost.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      OrderId: v.pipe(
        v.string(),
        v.regex(/oo-[a-f0-9]{17}$/),
        v.minCodePoints(1),
        v.maxCodePoints(20),
      ),
    }),
  )
  .output(CancelOrderOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrders = os
  .route({
    method: 'POST',
    path: '/orders',
    description: 'Creates an order for an Outpost.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      OutpostIdentifier: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/),
          v.minCodePoints(1),
          v.maxCodePoints(180),
        ),
        v.description(' The ID or the Amazon Resource Name (ARN) of the Outpost. '),
      ),
      LineItems: v.pipe(
        v.pipe(v.array(LineItemRequestSchema), v.minLength(1), v.maxLength(20)),
        v.description('The line items that make up the order.'),
      ),
      PaymentOption: v.pipe(
        v.picklist(['ALL_UPFRONT', 'NO_UPFRONT', 'PARTIAL_UPFRONT']),
        v.description('The payment option.'),
      ),
      PaymentTerm: v.optional(
        v.pipe(v.picklist(['THREE_YEARS', 'ONE_YEAR']), v.description('The payment terms.')),
      ),
    }),
  )
  .output(CreateOrderOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrdersOrderId = os
  .route({
    method: 'GET',
    path: '/orders/{OrderId}',
    description: 'Gets information about the specified order.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      OrderId: v.pipe(
        v.string(),
        v.regex(/oo-[a-f0-9]{17}$/),
        v.minCodePoints(1),
        v.maxCodePoints(20),
      ),
    }),
  )
  .output(GetOrderOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
