import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DimensionSchema,
  MetricDataQuerySchema,
  ResourceNameSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const ActionPutMetricAlarmRouter = t.router({
  getActionPutMetricAlarm: t.procedure
    .input(
      z.object({
        AlarmName: z.string().min(1).max(255),
        AlarmDescription: z.string().min(0).max(1024).exactOptional(),
        ActionsEnabled: z.boolean().exactOptional(),
        OKActions: z.array(ResourceNameSchema).max(5).exactOptional(),
        AlarmActions: z.array(ResourceNameSchema).max(5).exactOptional(),
        InsufficientDataActions: z.array(ResourceNameSchema).max(5).exactOptional(),
        MetricName: z.string().min(1).max(255).exactOptional(),
        Namespace: z
          .string()
          .regex(/[^:].*/)
          .min(1)
          .max(255)
          .exactOptional(),
        Statistic: z.enum(['SampleCount', 'Average', 'Sum', 'Minimum', 'Maximum']).exactOptional(),
        ExtendedStatistic: z.string().exactOptional(),
        Dimensions: z.array(DimensionSchema).max(30).exactOptional(),
        Period: z.int().min(1).exactOptional(),
        Unit: z
          .enum([
            'Seconds',
            'Microseconds',
            'Milliseconds',
            'Bytes',
            'Kilobytes',
            'Megabytes',
            'Gigabytes',
            'Terabytes',
            'Bits',
            'Kilobits',
            'Megabits',
            'Gigabits',
            'Terabits',
            'Percent',
            'Count',
            'Bytes/Second',
            'Kilobytes/Second',
            'Megabytes/Second',
            'Gigabytes/Second',
            'Terabytes/Second',
            'Bits/Second',
            'Kilobits/Second',
            'Megabits/Second',
            'Gigabits/Second',
            'Terabits/Second',
            'Count/Second',
            'None',
          ])
          .exactOptional(),
        EvaluationPeriods: z.int().min(1),
        DatapointsToAlarm: z.int().min(1).exactOptional(),
        Threshold: z.number().exactOptional(),
        ComparisonOperator: z.enum([
          'GreaterThanOrEqualToThreshold',
          'GreaterThanThreshold',
          'LessThanThreshold',
          'LessThanOrEqualToThreshold',
          'LessThanLowerOrGreaterThanUpperThreshold',
          'LessThanLowerThreshold',
          'GreaterThanUpperThreshold',
        ]),
        TreatMissingData: z.string().min(1).max(255).exactOptional(),
        EvaluateLowSampleCountPercentile: z.string().min(1).max(255).exactOptional(),
        Metrics: z.array(MetricDataQuerySchema).exactOptional(),
        Tags: z.array(TagSchema).exactOptional(),
        ThresholdMetricId: z.string().min(1).max(255).exactOptional(),
        Action: z.literal('PutMetricAlarm'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutMetricAlarm: t.procedure
    .input(z.object({ Action: z.literal('PutMetricAlarm'), Version: z.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
