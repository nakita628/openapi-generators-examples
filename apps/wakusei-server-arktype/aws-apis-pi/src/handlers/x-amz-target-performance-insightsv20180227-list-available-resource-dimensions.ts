import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DimensionsMetricListSchema,
  ListAvailableResourceDimensionsResponseSchema,
  RequestStringSchema,
  ServiceTypeSchema,
} from '../components'

export const postXAmzTargetPerformanceInsightsv20180227ListAvailableResourceDimensions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceDimensions',
    description:
      'Retrieve the dimensions that can be queried for each specified metric type on a specified DB instance.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      ServiceType: type(ServiceTypeSchema).and(
        type('unknown').describe(
          'The Amazon Web Services service for which Performance Insights returns metrics.',
        ),
      ),
      Identifier: type(RequestStringSchema).and(
        type('unknown').describe(
          'An immutable identifier for a data source that is unique within an Amazon Web Services Region. Performance Insights gathers metrics from this data source. To use an Amazon RDS DB instance as a data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VWZ</code>. ',
        ),
      ),
      Metrics: type(DimensionsMetricListSchema).and(
        type('unknown').describe(
          'The types of metrics for which to retrieve dimensions. Valid values include <code>db.load</code>.',
        ),
      ),
    }),
  )
  .output(ListAvailableResourceDimensionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
