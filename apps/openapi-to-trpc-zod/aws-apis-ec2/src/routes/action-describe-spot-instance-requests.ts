import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, SpotInstanceRequestIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeSpotInstanceRequestsRouter = t.router({
  getActionDescribeSpotInstanceRequests: t.procedure
    .input(
      z.object({
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        SpotInstanceRequestId: z
          .array(z.intersection(SpotInstanceRequestIdSchema, z.any()))
          .exactOptional(),
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().exactOptional(),
        Action: z.literal('DescribeSpotInstanceRequests'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSpotInstanceRequests: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeSpotInstanceRequests'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
