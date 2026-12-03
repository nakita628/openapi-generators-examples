import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeUsageLimitsRouter = t.router({
  getActionDescribeUsageLimits: t.procedure
    .input(
      z.object({
        UsageLimitId: z.string().max(2147483647).exactOptional(),
        ClusterIdentifier: z.string().max(2147483647).exactOptional(),
        FeatureType: z
          .enum(['spectrum', 'concurrency-scaling', 'cross-region-datasharing'])
          .exactOptional(),
        MaxRecords: z.int().exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        TagKeys: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        TagValues: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Action: z.literal('DescribeUsageLimits'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeUsageLimits: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeUsageLimits'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
