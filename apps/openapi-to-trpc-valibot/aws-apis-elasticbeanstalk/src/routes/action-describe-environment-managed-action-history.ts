import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeEnvironmentManagedActionHistoryRouter = t.router({
  getActionDescribeEnvironmentManagedActionHistory: t.procedure
    .input(
      v.object({
        EnvironmentId: v.optional(v.string()),
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        NextToken: v.optional(v.string()),
        MaxItems: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        Action: v.literal('DescribeEnvironmentManagedActionHistory'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeEnvironmentManagedActionHistory: t.procedure
    .input(
      v.object({
        MaxItems: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeEnvironmentManagedActionHistory'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
