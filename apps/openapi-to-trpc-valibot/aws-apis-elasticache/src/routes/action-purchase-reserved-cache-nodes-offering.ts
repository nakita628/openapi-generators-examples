import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionPurchaseReservedCacheNodesOfferingRouter = t.router({
  getActionPurchaseReservedCacheNodesOffering: t.procedure
    .input(
      v.object({
        ReservedCacheNodesOfferingId: v.string(),
        ReservedCacheNodeId: v.optional(v.string()),
        CacheNodeCount: v.optional(v.pipe(v.number(), v.integer())),
        Tags: v.optional(v.array(v.intersect([TagSchema, v.any()]))),
        Action: v.literal('PurchaseReservedCacheNodesOffering'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPurchaseReservedCacheNodesOffering: t.procedure
    .input(
      v.object({
        Action: v.literal('PurchaseReservedCacheNodesOffering'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
