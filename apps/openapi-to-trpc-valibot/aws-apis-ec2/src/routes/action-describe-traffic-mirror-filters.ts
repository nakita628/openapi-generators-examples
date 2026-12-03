import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, TrafficMirrorFilterIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeTrafficMirrorFiltersRouter = t.router({
  getActionDescribeTrafficMirrorFilters: t.procedure
    .input(
      v.object({
        TrafficMirrorFilterId: v.optional(
          v.array(v.intersect([TrafficMirrorFilterIdSchema, v.any()])),
        ),
        DryRun: v.optional(v.boolean()),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(1000))),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeTrafficMirrorFilters'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTrafficMirrorFilters: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeTrafficMirrorFilters'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
