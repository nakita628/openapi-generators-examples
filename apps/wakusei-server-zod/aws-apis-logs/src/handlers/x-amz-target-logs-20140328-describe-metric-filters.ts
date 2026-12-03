import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeMetricFiltersResponseSchema,
  FilterNameSchema,
  LogGroupNameSchema,
  MetricNameSchema,
  MetricNamespaceSchema,
} from '../components'

export const postXAmzTargetLogs20140328DescribeMetricFilters = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.DescribeMetricFilters',
    description:
      'Lists the specified metric filters. You can list all of the metric filters or filter the results by log name, prefix, metric name, or metric namespace. The results are ASCII-sorted by filter name.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
