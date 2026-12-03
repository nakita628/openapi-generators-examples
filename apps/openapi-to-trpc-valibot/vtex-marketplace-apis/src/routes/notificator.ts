import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const notificatorRouter = t.router({
  postNotificatorSellerIdChangenotificationSkuIdInventory: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        sellerId: v.optional(v.string(), 'seller123'),
        skuId: v.optional(v.string(), '1234'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificatorSellerIdChangenotificationSkuIdPrice: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        sellerId: v.optional(v.string(), 'seller123'),
        skuId: v.optional(v.string(), '1234'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
