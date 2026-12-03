import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MetricName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      Namespace: v.pipe(v.string(), v.regex(/[^:].*/), v.minCodePoints(1), v.maxCodePoints(255)),
      Statistic: v.optional(v.picklist(['SampleCount', 'Average', 'Sum', 'Minimum', 'Maximum'])),
      ExtendedStatistic: v.optional(v.string()),
      Dimensions: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(DimensionSchema),
          v.maxLength(30),
        ),
      ),
      Period: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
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
    v.object({ Action: v.literal('DescribeAlarmsForMetric'), Version: v.literal('2010-08-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
