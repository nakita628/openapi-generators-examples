import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DimensionSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAlarmsForMetricRouter = t.router({
  getActionDescribeAlarmsForMetric: t.procedure
    .input(
      v.object({
        MetricName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        Namespace: v.pipe(v.string(), v.regex(/[^:].*/), v.minCodePoints(1), v.maxCodePoints(255)),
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
        Action: v.literal('DescribeAlarmsForMetric'),
        Version: v.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAlarmsForMetric: t.procedure
    .input(
      v.object({ Action: v.literal('DescribeAlarmsForMetric'), Version: v.literal('2010-08-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
