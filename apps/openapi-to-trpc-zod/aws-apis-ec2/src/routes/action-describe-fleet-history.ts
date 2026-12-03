import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeFleetHistoryRouter = t.router({
  getActionDescribeFleetHistory: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        EventType: z.enum(['instance-change', 'fleet-change', 'service-error']).exactOptional(),
        MaxResults: z.int().exactOptional(),
        NextToken: z.string().exactOptional(),
        FleetId: z.string(),
        StartTime: z.iso.datetime({ offset: true }),
        Action: z.literal('DescribeFleetHistory'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeFleetHistory: t.procedure
    .input(
      z.object({ Action: z.literal('DescribeFleetHistory'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
