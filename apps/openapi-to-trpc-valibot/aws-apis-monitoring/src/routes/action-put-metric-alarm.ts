import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        AlarmName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        AlarmDescription: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))),
        ActionsEnabled: v.optional(v.boolean()),
        OKActions: v.optional(v.pipe(v.array(ResourceNameSchema), v.maxLength(5))),
        AlarmActions: v.optional(v.pipe(v.array(ResourceNameSchema), v.maxLength(5))),
        InsufficientDataActions: v.optional(v.pipe(v.array(ResourceNameSchema), v.maxLength(5))),
        MetricName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        Namespace: v.optional(
          v.pipe(v.string(), v.regex(/[^:].*/), v.minCodePoints(1), v.maxCodePoints(255)),
        ),
        Statistic: v.optional(v.picklist(['SampleCount', 'Average', 'Sum', 'Minimum', 'Maximum'])),
        ExtendedStatistic: v.optional(v.string()),
        Dimensions: v.optional(v.pipe(v.array(DimensionSchema), v.maxLength(30))),
        Period: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        Unit: v.optional(
          v.picklist([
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
          ]),
        ),
        EvaluationPeriods: v.pipe(v.number(), v.integer(), v.minValue(1)),
        DatapointsToAlarm: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        Threshold: v.optional(v.number()),
        ComparisonOperator: v.picklist([
          'GreaterThanOrEqualToThreshold',
          'GreaterThanThreshold',
          'LessThanThreshold',
          'LessThanOrEqualToThreshold',
          'LessThanLowerOrGreaterThanUpperThreshold',
          'LessThanLowerThreshold',
          'GreaterThanUpperThreshold',
        ]),
        TreatMissingData: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        EvaluateLowSampleCountPercentile: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        ),
        Metrics: v.optional(v.array(MetricDataQuerySchema)),
        Tags: v.optional(v.array(TagSchema)),
        ThresholdMetricId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        Action: v.literal('PutMetricAlarm'),
        Version: v.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutMetricAlarm: t.procedure
    .input(v.object({ Action: v.literal('PutMetricAlarm'), Version: v.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
