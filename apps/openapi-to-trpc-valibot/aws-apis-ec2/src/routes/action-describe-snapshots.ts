import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, SnapshotIdSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeSnapshotsRouter = t.router({
  getActionDescribeSnapshots: t.procedure
    .input(
      v.object({
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer())),
        NextToken: v.optional(v.string()),
        Owner: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        RestorableBy: v.optional(v.array(StringSchema)),
        SnapshotId: v.optional(v.array(v.intersect([SnapshotIdSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DescribeSnapshots'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSnapshots: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeSnapshots'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
