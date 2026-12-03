import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionPurchaseReservedNodeOfferingRouter = t.router({
  getActionPurchaseReservedNodeOffering: t.procedure
    .input(
      z.object({
        ReservedNodeOfferingId: z.string().max(2147483647),
        NodeCount: z.int().exactOptional(),
        Action: z.literal('PurchaseReservedNodeOffering'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPurchaseReservedNodeOffering: t.procedure
    .input(
      z.object({
        Action: z.literal('PurchaseReservedNodeOffering'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
