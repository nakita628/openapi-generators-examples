import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MetricStreamFilterSchema,
  MetricStreamStatisticsConfigurationSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const ActionPutMetricStreamRouter = t.router({
  getActionPutMetricStream: t.procedure
    .input(
      z.object({
        Name: z.string().min(1).max(255),
        IncludeFilters: z.array(MetricStreamFilterSchema).exactOptional(),
        ExcludeFilters: z.array(MetricStreamFilterSchema).exactOptional(),
        FirehoseArn: z.string().min(1).max(1024),
        RoleArn: z.string().min(1).max(1024),
        OutputFormat: z.enum(['json', 'opentelemetry0.7']),
        Tags: z.array(TagSchema).exactOptional(),
        StatisticsConfigurations: z
          .array(MetricStreamStatisticsConfigurationSchema)
          .exactOptional(),
        IncludeLinkedAccountsMetrics: z.boolean().exactOptional(),
        Action: z.literal('PutMetricStream'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutMetricStream: t.procedure
    .input(z.object({ Action: z.literal('PutMetricStream'), Version: z.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
