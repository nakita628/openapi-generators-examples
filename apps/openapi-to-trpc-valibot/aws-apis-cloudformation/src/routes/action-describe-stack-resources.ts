import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeStackResourcesRouter = t.router({
  getActionDescribeStackResources: t.procedure
    .input(
      v.object({
        StackName: v.optional(v.string()),
        LogicalResourceId: v.optional(v.string()),
        PhysicalResourceId: v.optional(v.string()),
        Action: v.literal('DescribeStackResources'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeStackResources: t.procedure
    .input(
      v.object({ Action: v.literal('DescribeStackResources'), Version: v.literal('2010-05-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
