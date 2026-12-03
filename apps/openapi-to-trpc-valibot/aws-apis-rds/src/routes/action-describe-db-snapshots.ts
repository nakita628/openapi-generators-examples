import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeDBSnapshotsRouter = t.router({
  getActionDescribeDBSnapshots: t.procedure
    .input(
      v.object({
        DBInstanceIdentifier: v.optional(v.string()),
        DBSnapshotIdentifier: v.optional(v.string()),
        SnapshotType: v.optional(v.string()),
        Filters: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer())),
        Marker: v.optional(v.string()),
        IncludeShared: v.optional(v.boolean()),
        IncludePublic: v.optional(v.boolean()),
        DbiResourceId: v.optional(v.string()),
        Action: v.literal('DescribeDBSnapshots'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeDBSnapshots: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeDBSnapshots'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
