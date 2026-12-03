import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      logGroupName: v.optional(
        v.intersect([
          LogGroupNameSchema,
          v.pipe(v.any(), v.description('The name of the log group.')),
        ]),
      ),
      filterNamePrefix: v.optional(
        v.intersect([
          FilterNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The prefix to match. CloudWatch Logs uses the value that you set here only if you also include the <code>logGroupName</code> parameter in your request.',
            ),
          ),
        ]),
      ),
      metricName: v.optional(
        v.intersect([
          MetricNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters results to include only those with the specified metric name. If you include this parameter in your request, you must also include the <code>metricNamespace</code> parameter.',
            ),
          ),
        ]),
      ),
      metricNamespace: v.optional(
        v.intersect([
          MetricNamespaceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters results to include only those in the specified namespace. If you include this parameter in your request, you must also include the <code>metricName</code> parameter.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeMetricFiltersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
