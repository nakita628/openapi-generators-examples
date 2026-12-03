import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, InstanceEventWindowIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeInstanceEventWindowsRouter = t.router({
  getActionDescribeInstanceEventWindows: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        InstanceEventWindowId: v.optional(
          v.array(v.intersect([InstanceEventWindowIdSchema, v.any()])),
        ),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(20), v.maxValue(500))),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeInstanceEventWindows'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeInstanceEventWindows: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeInstanceEventWindows'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
