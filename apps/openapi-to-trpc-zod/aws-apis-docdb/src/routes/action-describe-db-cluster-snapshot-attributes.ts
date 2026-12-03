import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeDBClusterSnapshotAttributesRouter = t.router({
  getActionDescribeDBClusterSnapshotAttributes: t.procedure
    .input(
      z.object({
        DBClusterSnapshotIdentifier: z.string(),
        Action: z.literal('DescribeDBClusterSnapshotAttributes'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeDBClusterSnapshotAttributes: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeDBClusterSnapshotAttributes'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
