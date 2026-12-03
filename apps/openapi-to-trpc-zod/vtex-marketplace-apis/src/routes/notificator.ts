import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const notificatorRouter = t.router({
  postNotificatorSellerIdChangenotificationSkuIdInventory: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        sellerId: z.string().default('seller123'),
        skuId: z.string().default('1234'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificatorSellerIdChangenotificationSkuIdPrice: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        sellerId: z.string().default('seller123'),
        skuId: z.string().default('1234'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
