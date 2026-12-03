import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      OrderId: z
        .string()
        .regex(/oo-[a-f0-9]{17}$/)
        .min(1)
        .max(20),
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
    z.object({
      OutpostIdentifier: z
        .string()
        .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
        .min(1)
        .max(180)
        .meta({ description: ' The ID or the Amazon Resource Name (ARN) of the Outpost. ' }),
      LineItems: z
        .array(LineItemRequestSchema)
        .min(1)
        .max(20)
        .meta({ description: 'The line items that make up the order.' }),
      PaymentOption: z
        .enum(['ALL_UPFRONT', 'NO_UPFRONT', 'PARTIAL_UPFRONT'])
        .meta({ description: 'The payment option.' }),
      PaymentTerm: z
        .enum(['THREE_YEARS', 'ONE_YEAR'])
        .meta({ description: 'The payment terms.' })
        .exactOptional(),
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
    z.object({
      OrderId: z
        .string()
        .regex(/oo-[a-f0-9]{17}$/)
        .min(1)
        .max(20),
    }),
  )
  .output(GetOrderOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
