import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ServiceType: z.intersection(
        ServiceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services service for which Performance Insights returns metrics.',
          }),
      ),
      Identifier: z.intersection(
        RequestStringSchema,
        z
          .any()
          .meta({
            description:
              'An immutable identifier for a data source that is unique within an Amazon Web Services Region. Performance Insights gathers metrics from this data source. To use an Amazon RDS DB instance as a data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VWZ</code>. ',
          }),
      ),
      MetricTypes: z.intersection(
        MetricTypeListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The types of metrics to return in the response. Valid values in the array include the following:</p> <ul> <li> <p> <code>os</code> (OS counter metrics) - All engines</p> </li> <li> <p> <code>db</code> (DB load metrics) - All engines except for Amazon DocumentDB</p> </li> <li> <p> <code>db.sql.stats</code> (per-SQL metrics) - All engines except for Amazon DocumentDB</p> </li> <li> <p> <code>db.sql_tokenized.stats</code> (per-SQL digest metrics) - All engines except for Amazon DocumentDB</p> </li> </ul>',
          }),
      ),
    }),
  )
  .output(ListAvailableResourceMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
