import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AlarmName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          AlarmDescription: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          ActionsEnabled: Schema.optionalKey(Schema.Boolean),
          OKActions: Schema.optionalKey(
            Schema.Array(ResourceNameSchema).check(Schema.isMaxLength(5)),
          ),
          AlarmActions: Schema.optionalKey(
            Schema.Array(ResourceNameSchema).check(Schema.isMaxLength(5)),
          ),
          InsufficientDataActions: Schema.optionalKey(
            Schema.Array(ResourceNameSchema).check(Schema.isMaxLength(5)),
          ),
          MetricName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          Namespace: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[^:].*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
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
          EvaluationPeriods: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          DatapointsToAlarm: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          Threshold: Schema.optionalKey(Schema.Number),
          ComparisonOperator: Schema.Literals([
            'GreaterThanOrEqualToThreshold',
            'GreaterThanThreshold',
            'LessThanThreshold',
            'LessThanOrEqualToThreshold',
            'LessThanLowerOrGreaterThanUpperThreshold',
            'LessThanLowerThreshold',
            'GreaterThanUpperThreshold',
          ]),
          TreatMissingData: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          EvaluateLowSampleCountPercentile: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          Metrics: Schema.optionalKey(Schema.Array(MetricDataQuerySchema)),
          Tags: Schema.optionalKey(Schema.Array(TagSchema)),
          ThresholdMetricId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          Action: Schema.Literal('PutMetricAlarm'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutMetricAlarm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('PutMetricAlarm'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
