import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DimensionSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAlarmsForMetricRouter = t.router({
  getActionDescribeAlarmsForMetric: t.procedure
    .input(
      z.object({
        MetricName: z.string().min(1).max(255),
        Namespace: z
          .string()
          .regex(/[^:].*/)
          .min(1)
          .max(255),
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
        Action: z.literal('DescribeAlarmsForMetric'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAlarmsForMetric: t.procedure
    .input(
      z.object({ Action: z.literal('DescribeAlarmsForMetric'), Version: z.literal('2010-08-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
