import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, VerifiedAccessGroupIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVerifiedAccessGroupsRouter = t.router({
  getActionDescribeVerifiedAccessGroups: t.procedure
    .input(
      v.object({
        VerifiedAccessGroupId: v.optional(
          v.array(v.intersect([VerifiedAccessGroupIdSchema, v.any()])),
        ),
        VerifiedAccessInstanceId: v.optional(v.string()),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(1000))),
        NextToken: v.optional(v.string()),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DescribeVerifiedAccessGroups'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVerifiedAccessGroups: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeVerifiedAccessGroups'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
