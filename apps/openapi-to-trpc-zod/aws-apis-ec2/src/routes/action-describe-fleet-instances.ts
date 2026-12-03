import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeFleetInstancesRouter = t.router({
  getActionDescribeFleetInstances: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        MaxResults: z.int().exactOptional(),
        NextToken: z.string().exactOptional(),
        FleetId: z.string(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        Action: z.literal('DescribeFleetInstances'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeFleetInstances: t.procedure
    .input(
      z.object({ Action: z.literal('DescribeFleetInstances'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
