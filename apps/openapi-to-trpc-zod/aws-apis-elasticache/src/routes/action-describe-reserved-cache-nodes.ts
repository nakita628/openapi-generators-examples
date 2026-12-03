import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeReservedCacheNodesRouter = t.router({
  getActionDescribeReservedCacheNodes: t.procedure
    .input(
      z.object({
        ReservedCacheNodeId: z.string().exactOptional(),
        ReservedCacheNodesOfferingId: z.string().exactOptional(),
        CacheNodeType: z.string().exactOptional(),
        Duration: z.string().exactOptional(),
        ProductDescription: z.string().exactOptional(),
        OfferingType: z.string().exactOptional(),
        MaxRecords: z.int().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeReservedCacheNodes'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeReservedCacheNodes: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeReservedCacheNodes'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
