import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SpotFleetRequestIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeSpotFleetRequestsRouter = t.router({
  getActionDescribeSpotFleetRequests: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        MaxResults: z.int().exactOptional(),
        NextToken: z.string().exactOptional(),
        SpotFleetRequestId: z
          .array(z.intersection(SpotFleetRequestIdSchema, z.any()))
          .exactOptional(),
        Action: z.literal('DescribeSpotFleetRequests'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSpotFleetRequests: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeSpotFleetRequests'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
