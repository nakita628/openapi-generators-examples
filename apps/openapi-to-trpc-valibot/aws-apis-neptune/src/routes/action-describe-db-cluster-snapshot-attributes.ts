import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeDBClusterSnapshotAttributesRouter = t.router({
  getActionDescribeDBClusterSnapshotAttributes: t.procedure
    .input(
      v.object({
        DBClusterSnapshotIdentifier: v.string(),
        Action: v.literal('DescribeDBClusterSnapshotAttributes'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeDBClusterSnapshotAttributes: t.procedure
    .input(
      v.object({
        Action: v.literal('DescribeDBClusterSnapshotAttributes'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
