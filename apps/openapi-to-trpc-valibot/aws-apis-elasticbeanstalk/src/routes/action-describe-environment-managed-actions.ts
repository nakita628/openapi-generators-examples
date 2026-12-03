import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeEnvironmentManagedActionsRouter = t.router({
  getActionDescribeEnvironmentManagedActions: t.procedure
    .input(
      v.object({
        EnvironmentName: v.optional(v.string()),
        EnvironmentId: v.optional(v.string()),
        Status: v.optional(v.picklist(['Scheduled', 'Pending', 'Running', 'Unknown'])),
        Action: v.literal('DescribeEnvironmentManagedActions'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeEnvironmentManagedActions: t.procedure
    .input(
      v.object({
        Action: v.literal('DescribeEnvironmentManagedActions'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
