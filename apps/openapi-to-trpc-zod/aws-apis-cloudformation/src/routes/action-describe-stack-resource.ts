import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeStackResourceRouter = t.router({
  getActionDescribeStackResource: t.procedure
    .input(
      z.object({
        StackName: z.string(),
        LogicalResourceId: z.string(),
        Action: z.literal('DescribeStackResource'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeStackResource: t.procedure
    .input(
      z.object({ Action: z.literal('DescribeStackResource'), Version: z.literal('2010-05-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
