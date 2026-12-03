import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, FleetIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeFleetsRouter = t.router({
  getActionDescribeFleets: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        MaxResults: v.optional(v.pipe(v.number(), v.integer())),
        NextToken: v.optional(v.string()),
        FleetId: v.optional(v.array(FleetIdSchema)),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        Action: v.literal('DescribeFleets'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeFleets: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeFleets'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
