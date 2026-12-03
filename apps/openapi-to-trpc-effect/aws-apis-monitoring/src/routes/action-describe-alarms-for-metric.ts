import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DimensionSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAlarmsForMetricRouter = t.router({
  getActionDescribeAlarmsForMetric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MetricName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          Namespace: Schema.String.check(
            Schema.isPattern(/[^:].*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          Statistic: Schema.optionalKey(
            Schema.Literals(['SampleCount', 'Average', 'Sum', 'Minimum', 'Maximum']),
          ),
          ExtendedStatistic: Schema.optionalKey(Schema.String),
          Dimensions: Schema.optionalKey(
            Schema.Array(DimensionSchema).check(Schema.isMaxLength(30)),
          ),
          Period: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          Unit: Schema.optionalKey(
            Schema.Literals([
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
          Action: Schema.Literal('DescribeAlarmsForMetric'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAlarmsForMetric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeAlarmsForMetric'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
