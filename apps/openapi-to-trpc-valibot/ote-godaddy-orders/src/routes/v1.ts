import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OrderListSchema, OrderSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Orders: t.procedure
    .input(
      v.object({
        periodStart: v.optional(v.string()),
        periodEnd: v.optional(v.string()),
        domain: v.optional(v.string()),
        productGroupId: v.optional(v.pipe(v.number(), v.integer())),
        paymentProfileId: v.optional(v.pipe(v.number(), v.integer())),
        parentOrderId: v.optional(v.string()),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 25),
        sort: v.optional(
          v.picklist([
            'createdAt',
            '-createdAt',
            'orderId',
            '-orderId',
            'pricing.total',
            '-pricing.total',
          ]),
          '-createdAt',
        ),
      }),
    )
    .output(OrderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersOrderId: t.procedure
    .input(v.object({ orderId: v.string() }))
    .output(OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
