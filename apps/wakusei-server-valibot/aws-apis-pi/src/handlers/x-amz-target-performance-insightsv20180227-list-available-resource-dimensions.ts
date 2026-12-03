import { os } from '@orpc/server'
import * as v from 'valibot'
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
      Metrics: v.intersect([
        DimensionsMetricListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The types of metrics for which to retrieve dimensions. Valid values include <code>db.load</code>.',
          ),
        ),
      ]),
    }),
  )
  .output(ListAvailableResourceDimensionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
