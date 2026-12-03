import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MetricStreamFilterSchema,
  MetricStreamStatisticsConfigurationSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const ActionPutMetricStreamRouter = t.router({
  getActionPutMetricStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          IncludeFilters: Schema.optionalKey(Schema.Array(MetricStreamFilterSchema)),
          ExcludeFilters: Schema.optionalKey(Schema.Array(MetricStreamFilterSchema)),
          FirehoseArn: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ),
          RoleArn: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ),
          OutputFormat: Schema.Literals(['json', 'opentelemetry0.7']),
          Tags: Schema.optionalKey(Schema.Array(TagSchema)),
          StatisticsConfigurations: Schema.optionalKey(
            Schema.Array(MetricStreamStatisticsConfigurationSchema),
          ),
          IncludeLinkedAccountsMetrics: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('PutMetricStream'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutMetricStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('PutMetricStream'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
