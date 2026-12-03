import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionPurchaseReservedNodeOfferingRouter = t.router({
  getActionPurchaseReservedNodeOffering: t.procedure
    .input(
      v.object({
        ReservedNodeOfferingId: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        NodeCount: v.optional(v.pipe(v.number(), v.integer())),
        Action: v.literal('PurchaseReservedNodeOffering'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPurchaseReservedNodeOffering: t.procedure
    .input(
      v.object({
        Action: v.literal('PurchaseReservedNodeOffering'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
