import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrders: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersOrderId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
