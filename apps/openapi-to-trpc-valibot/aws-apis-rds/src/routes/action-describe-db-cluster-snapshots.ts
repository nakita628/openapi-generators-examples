import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeDBClusterSnapshotsRouter = t.router({
  getActionDescribeDBClusterSnapshots: t.procedure
    .input(
      v.object({
        DBClusterIdentifier: v.optional(v.string()),
        DBClusterSnapshotIdentifier: v.optional(v.string()),
        SnapshotType: v.optional(v.string()),
        Filters: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer())),
        Marker: v.optional(v.string()),
        IncludeShared: v.optional(v.boolean()),
        IncludePublic: v.optional(v.boolean()),
        DbClusterResourceId: v.optional(v.string()),
        Action: v.literal('DescribeDBClusterSnapshots'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeDBClusterSnapshots: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeDBClusterSnapshots'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
