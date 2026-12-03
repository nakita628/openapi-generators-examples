import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OrderListSchema, OrderSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Orders: t.procedure
    .input(
      z.object({
        periodStart: z.string().exactOptional(),
        periodEnd: z.string().exactOptional(),
        domain: z.string().exactOptional(),
        productGroupId: z.int().exactOptional(),
        paymentProfileId: z.int().exactOptional(),
        parentOrderId: z.string().exactOptional(),
        offset: z.int().default(0).exactOptional(),
        limit: z.int().min(1).max(10000).default(25).exactOptional(),
        sort: z
          .enum([
            'createdAt',
            '-createdAt',
            'orderId',
            '-orderId',
            'pricing.total',
            '-pricing.total',
          ])
          .default('-createdAt')
          .exactOptional(),
      }),
    )
    .output(OrderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersOrderId: t.procedure
    .input(z.object({ orderId: z.string() }))
    .output(OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
