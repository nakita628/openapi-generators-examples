import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ListAvailableResourceMetricsResponseSchema,
  MetricTypeListSchema,
  RequestStringSchema,
  ServiceTypeSchema,
} from '../components'

export const postXAmzTargetPerformanceInsightsv20180227ListAvailableResourceMetrics = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceMetrics',
    description:
      'Retrieve metrics of the specified types that can be queried for a specified DB instance. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ServiceType: v.intersect([
        ServiceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services service for which Performance Insights returns metrics.',
          ),
        ),
      ]),
      Identifier: v.intersect([
        RequestStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An immutable identifier for a data source that is unique within an Amazon Web Services Region. Performance Insights gathers metrics from this data source. To use an Amazon RDS DB instance as a data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VWZ</code>. ',
          ),
        ),
      ]),
      MetricTypes: v.intersect([
        MetricTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The types of metrics to return in the response. Valid values in the array include the following:</p> <ul> <li> <p> <code>os</code> (OS counter metrics) - All engines</p> </li> <li> <p> <code>db</code> (DB load metrics) - All engines except for Amazon DocumentDB</p> </li> <li> <p> <code>db.sql.stats</code> (per-SQL metrics) - All engines except for Amazon DocumentDB</p> </li> <li> <p> <code>db.sql_tokenized.stats</code> (per-SQL digest metrics) - All engines except for Amazon DocumentDB</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  )
  .output(ListAvailableResourceMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
