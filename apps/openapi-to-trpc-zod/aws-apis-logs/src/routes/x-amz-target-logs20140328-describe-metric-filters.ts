import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeMetricFiltersResponseSchema,
  FilterNameSchema,
  LogGroupNameSchema,
  MetricNameSchema,
  MetricNamespaceSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DescribeMetricFiltersRouter = t.router({
  postXAmzTargetLogs20140328DescribeMetricFilters: t.procedure
    .input(
      z.object({
        limit: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        logGroupName: z
          .intersection(
            LogGroupNameSchema,
            z.any().meta({ description: 'The name of the log group.' }),
          )
          .exactOptional(),
        filterNamePrefix: z
          .intersection(
            FilterNameSchema,
            z
              .any()
              .meta({
                description:
                  'The prefix to match. CloudWatch Logs uses the value that you set here only if you also include the <code>logGroupName</code> parameter in your request.',
              }),
          )
          .exactOptional(),
        metricName: z
          .intersection(
            MetricNameSchema,
            z
              .any()
              .meta({
                description:
                  'Filters results to include only those with the specified metric name. If you include this parameter in your request, you must also include the <code>metricNamespace</code> parameter.',
              }),
          )
          .exactOptional(),
        metricNamespace: z
          .intersection(
            MetricNamespaceSchema,
            z
              .any()
              .meta({
                description:
                  'Filters results to include only those in the specified namespace. If you include this parameter in your request, you must also include the <code>metricName</code> parameter.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeMetricFiltersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
