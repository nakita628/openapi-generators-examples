import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeRegionsRouter = t.router({
  getActionDescribeRegions: t.procedure
    .input(
      z.object({
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        RegionName: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        AllRegions: z.boolean().exactOptional(),
        Action: z.literal('DescribeRegions'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeRegions: t.procedure
    .input(z.object({ Action: z.literal('DescribeRegions'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
