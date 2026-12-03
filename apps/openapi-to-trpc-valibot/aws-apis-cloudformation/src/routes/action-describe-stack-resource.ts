import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeStackResourceRouter = t.router({
  getActionDescribeStackResource: t.procedure
    .input(
      v.object({
        StackName: v.string(),
        LogicalResourceId: v.string(),
        Action: v.literal('DescribeStackResource'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeStackResource: t.procedure
    .input(
      v.object({ Action: v.literal('DescribeStackResource'), Version: v.literal('2010-05-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
