import { os } from '@orpc/server'
import * as z from 'zod'
import { DimensionSchema } from '../components'

export const getActionDescribeAlarmsForMetric = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeAlarmsForMetric',
    description:
      '<p>Retrieves the alarms for the specified metric. To filter the results, specify a statistic, period, or unit.</p> <p>This operation retrieves only standard alarms that are based on the specified metric. It does not return alarms based on math expressions that use the specified metric, or composite alarms that use the specified metric.</p>',
    successDescription: 'Success',
  })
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
      Dimensions: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(DimensionSchema).max(30),
        )
        .exactOptional(),
      Period: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeAlarmsForMetric = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeAlarmsForMetric',
    description:
      '<p>Retrieves the alarms for the specified metric. To filter the results, specify a statistic, period, or unit.</p> <p>This operation retrieves only standard alarms that are based on the specified metric. It does not return alarms based on math expressions that use the specified metric, or composite alarms that use the specified metric.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DescribeAlarmsForMetric'), Version: z.literal('2010-08-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
