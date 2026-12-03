import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, SecurityGroupIdSchema, SecurityGroupNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeSecurityGroupsRouter = t.router({
  getActionDescribeSecurityGroups: t.procedure
    .input(
      v.object({
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        GroupId: v.optional(v.array(v.intersect([SecurityGroupIdSchema, v.any()]))),
        GroupName: v.optional(v.array(v.intersect([SecurityGroupNameSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        NextToken: v.optional(v.string()),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(1000))),
        Action: v.literal('DescribeSecurityGroups'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSecurityGroups: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeSecurityGroups'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
