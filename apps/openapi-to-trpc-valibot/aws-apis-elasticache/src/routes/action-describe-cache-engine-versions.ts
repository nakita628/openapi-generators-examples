import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeCacheEngineVersionsRouter = t.router({
  getActionDescribeCacheEngineVersions: t.procedure
    .input(
      v.object({
        Engine: v.optional(v.string()),
        EngineVersion: v.optional(v.string()),
        CacheParameterGroupFamily: v.optional(v.string()),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer())),
        Marker: v.optional(v.string()),
        DefaultOnly: v.optional(v.boolean()),
        Action: v.literal('DescribeCacheEngineVersions'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeCacheEngineVersions: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeCacheEngineVersions'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
