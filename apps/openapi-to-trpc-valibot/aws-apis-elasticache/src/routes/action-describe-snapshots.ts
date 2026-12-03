import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeSnapshotsRouter = t.router({
  getActionDescribeSnapshots: t.procedure
    .input(
      v.object({
        ReplicationGroupId: v.optional(v.string()),
        CacheClusterId: v.optional(v.string()),
        SnapshotName: v.optional(v.string()),
        SnapshotSource: v.optional(v.string()),
        Marker: v.optional(v.string()),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer())),
        ShowNodeGroupConfig: v.optional(v.boolean()),
        Action: v.literal('DescribeSnapshots'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSnapshots: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeSnapshots'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
