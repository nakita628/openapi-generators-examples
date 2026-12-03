import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          limit: v.string(),
          nextToken: v.string(),
          logGroupName: v.intersect([
            LogGroupNameSchema,
            v.pipe(v.any(), v.description('The name of the log group.')),
          ]),
          filterNamePrefix: v.intersect([
            FilterNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'The prefix to match. CloudWatch Logs uses the value that you set here only if you also include the <code>logGroupName</code> parameter in your request.',
              ),
            ),
          ]),
          metricName: v.intersect([
            MetricNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'Filters results to include only those with the specified metric name. If you include this parameter in your request, you must also include the <code>metricNamespace</code> parameter.',
              ),
            ),
          ]),
          metricNamespace: v.intersect([
            MetricNamespaceSchema,
            v.pipe(
              v.any(),
              v.description(
                'Filters results to include only those in the specified namespace. If you include this parameter in your request, you must also include the <code>metricName</code> parameter.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeMetricFiltersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
