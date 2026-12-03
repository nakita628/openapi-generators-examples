import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, VerifiedAccessInstanceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVerifiedAccessInstancesRouter = t.router({
  getActionDescribeVerifiedAccessInstances: t.procedure
    .input(
      v.object({
        VerifiedAccessInstanceId: v.optional(
          v.array(v.intersect([VerifiedAccessInstanceIdSchema, v.any()])),
        ),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(200))),
        NextToken: v.optional(v.string()),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DescribeVerifiedAccessInstances'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVerifiedAccessInstances: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeVerifiedAccessInstances'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
