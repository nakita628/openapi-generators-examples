import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeRegionsRouter = t.router({
  getActionDescribeRegions: t.procedure
    .input(
      v.object({
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        RegionName: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        AllRegions: v.optional(v.boolean()),
        Action: v.literal('DescribeRegions'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeRegions: t.procedure
    .input(v.object({ Action: v.literal('DescribeRegions'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
