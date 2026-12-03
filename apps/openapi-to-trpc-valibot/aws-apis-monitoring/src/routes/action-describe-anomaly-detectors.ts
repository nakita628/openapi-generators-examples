import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AnomalyDetectorTypeSchema, DimensionSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAnomalyDetectorsRouter = t.router({
  getActionDescribeAnomalyDetectors: t.procedure
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        Namespace: v.optional(
          v.pipe(v.string(), v.regex(/[^:].*/), v.minCodePoints(1), v.maxCodePoints(255)),
        ),
        MetricName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        Dimensions: v.optional(v.pipe(v.array(DimensionSchema), v.maxLength(30))),
        AnomalyDetectorTypes: v.optional(
          v.pipe(v.array(AnomalyDetectorTypeSchema), v.maxLength(2)),
        ),
        Action: v.literal('DescribeAnomalyDetectors'),
        Version: v.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAnomalyDetectors: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeAnomalyDetectors'),
        Version: v.literal('2010-08-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
