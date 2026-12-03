import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeSpotFleetRequestHistoryRouter = t.router({
  getActionDescribeSpotFleetRequestHistory: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        EventType: z
          .enum(['instanceChange', 'fleetRequestChange', 'error', 'information'])
          .exactOptional(),
        MaxResults: z.int().min(1).max(1000).exactOptional(),
        NextToken: z.string().exactOptional(),
        SpotFleetRequestId: z.string(),
        StartTime: z.iso.datetime({ offset: true }),
        Action: z.literal('DescribeSpotFleetRequestHistory'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSpotFleetRequestHistory: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeSpotFleetRequestHistory'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
