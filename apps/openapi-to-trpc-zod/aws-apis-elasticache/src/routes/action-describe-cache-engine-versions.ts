import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeCacheEngineVersionsRouter = t.router({
  getActionDescribeCacheEngineVersions: t.procedure
    .input(
      z.object({
        Engine: z.string().exactOptional(),
        EngineVersion: z.string().exactOptional(),
        CacheParameterGroupFamily: z.string().exactOptional(),
        MaxRecords: z.int().exactOptional(),
        Marker: z.string().exactOptional(),
        DefaultOnly: z.boolean().exactOptional(),
        Action: z.literal('DescribeCacheEngineVersions'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeCacheEngineVersions: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeCacheEngineVersions'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
