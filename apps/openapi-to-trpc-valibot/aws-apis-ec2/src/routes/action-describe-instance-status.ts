import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, InstanceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeInstanceStatusRouter = t.router({
  getActionDescribeInstanceStatus: t.procedure
    .input(
      v.object({
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        InstanceId: v.optional(v.array(v.intersect([InstanceIdSchema, v.any()]))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer())),
        NextToken: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        IncludeAllInstances: v.optional(v.boolean()),
        Action: v.literal('DescribeInstanceStatus'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeInstanceStatus: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeInstanceStatus'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
