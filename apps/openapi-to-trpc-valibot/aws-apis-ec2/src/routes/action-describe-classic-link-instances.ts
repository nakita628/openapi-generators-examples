import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, InstanceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeClassicLinkInstancesRouter = t.router({
  getActionDescribeClassicLinkInstances: t.procedure
    .input(
      v.object({
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        InstanceId: v.optional(v.array(v.intersect([InstanceIdSchema, v.any()]))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(1000))),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeClassicLinkInstances'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeClassicLinkInstances: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeClassicLinkInstances'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
