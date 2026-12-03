import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  MetricStreamFilterSchema,
  MetricStreamStatisticsConfigurationSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const ActionPutMetricStreamRouter = t.router({
  getActionPutMetricStream: t.procedure
    .input(
      v.object({
        Name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        IncludeFilters: v.optional(v.array(MetricStreamFilterSchema)),
        ExcludeFilters: v.optional(v.array(MetricStreamFilterSchema)),
        FirehoseArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        RoleArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        OutputFormat: v.picklist(['json', 'opentelemetry0.7']),
        Tags: v.optional(v.array(TagSchema)),
        StatisticsConfigurations: v.optional(v.array(MetricStreamStatisticsConfigurationSchema)),
        IncludeLinkedAccountsMetrics: v.optional(v.boolean()),
        Action: v.literal('PutMetricStream'),
        Version: v.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutMetricStream: t.procedure
    .input(v.object({ Action: v.literal('PutMetricStream'), Version: v.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
