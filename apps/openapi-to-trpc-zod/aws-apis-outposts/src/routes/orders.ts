import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CancelOrderOutputSchema,
  CreateOrderOutputSchema,
  GetOrderOutputSchema,
  LineItemRequestSchema,
} from '../components'

const t = initTRPC.create()

export const ordersRouter = t.router({
  postOrdersOrderIdCancel: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrders: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersOrderId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
