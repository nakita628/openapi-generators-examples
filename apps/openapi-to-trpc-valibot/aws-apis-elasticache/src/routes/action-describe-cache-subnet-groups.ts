import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeCacheSubnetGroupsRouter = t.router({
  getActionDescribeCacheSubnetGroups: t.procedure
    .input(
      v.object({
        CacheSubnetGroupName: v.optional(v.string()),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer())),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeCacheSubnetGroups'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeCacheSubnetGroups: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeCacheSubnetGroups'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
