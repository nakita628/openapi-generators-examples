import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, InstanceTypeSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeSpotPriceHistoryRouter = t.router({
  getActionDescribeSpotPriceHistory: t.procedure
    .input(
      z.object({
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        AvailabilityZone: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        EndTime: z.iso.datetime({ offset: true }).exactOptional(),
        InstanceType: z.array(InstanceTypeSchema).exactOptional(),
        MaxResults: z.int().exactOptional(),
        NextToken: z.string().exactOptional(),
        ProductDescription: z.array(StringSchema).exactOptional(),
        StartTime: z.iso.datetime({ offset: true }).exactOptional(),
        Action: z.literal('DescribeSpotPriceHistory'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSpotPriceHistory: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeSpotPriceHistory'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
