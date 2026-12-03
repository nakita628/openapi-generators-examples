import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeDBSnapshotAttributesRouter = t.router({
  getActionDescribeDBSnapshotAttributes: t.procedure
    .input(
      z.object({
        DBSnapshotIdentifier: z.string(),
        Action: z.literal('DescribeDBSnapshotAttributes'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeDBSnapshotAttributes: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeDBSnapshotAttributes'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
