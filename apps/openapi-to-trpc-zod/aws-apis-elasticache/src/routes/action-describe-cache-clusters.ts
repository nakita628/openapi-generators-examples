import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeCacheClustersRouter = t.router({
  getActionDescribeCacheClusters: t.procedure
    .input(
      z.object({
        CacheClusterId: z.string().exactOptional(),
        MaxRecords: z.int().exactOptional(),
        Marker: z.string().exactOptional(),
        ShowCacheNodeInfo: z.boolean().exactOptional(),
        ShowCacheClustersNotInReplicationGroups: z.boolean().exactOptional(),
        Action: z.literal('DescribeCacheClusters'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeCacheClusters: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeCacheClusters'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
