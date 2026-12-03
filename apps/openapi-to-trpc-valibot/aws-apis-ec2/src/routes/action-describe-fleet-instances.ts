import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeFleetInstancesRouter = t.router({
  getActionDescribeFleetInstances: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        MaxResults: v.optional(v.pipe(v.number(), v.integer())),
        NextToken: v.optional(v.string()),
        FleetId: v.string(),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        Action: v.literal('DescribeFleetInstances'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeFleetInstances: t.procedure
    .input(
      v.object({ Action: v.literal('DescribeFleetInstances'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
