import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AnomalyDetectorTypeSchema, DimensionSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAnomalyDetectorsRouter = t.router({
  getActionDescribeAnomalyDetectors: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().min(1).exactOptional(),
        Namespace: z
          .string()
          .regex(/[^:].*/)
          .min(1)
          .max(255)
          .exactOptional(),
        MetricName: z.string().min(1).max(255).exactOptional(),
        Dimensions: z.array(DimensionSchema).max(30).exactOptional(),
        AnomalyDetectorTypes: z.array(AnomalyDetectorTypeSchema).max(2).exactOptional(),
        Action: z.literal('DescribeAnomalyDetectors'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAnomalyDetectors: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeAnomalyDetectors'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
