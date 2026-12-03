import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionPurchaseReservedCacheNodesOfferingRouter = t.router({
  getActionPurchaseReservedCacheNodesOffering: t.procedure
    .input(
      z.object({
        ReservedCacheNodesOfferingId: z.string(),
        ReservedCacheNodeId: z.string().exactOptional(),
        CacheNodeCount: z.int().exactOptional(),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        Action: z.literal('PurchaseReservedCacheNodesOffering'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPurchaseReservedCacheNodesOffering: t.procedure
    .input(
      z.object({
        Action: z.literal('PurchaseReservedCacheNodesOffering'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
