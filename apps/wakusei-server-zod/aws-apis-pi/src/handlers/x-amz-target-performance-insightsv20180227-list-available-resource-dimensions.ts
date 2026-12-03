import { os } from '@orpc/server'
import * as z from 'zod'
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
      Metrics: z.intersection(
        DimensionsMetricListSchema,
        z
          .any()
          .meta({
            description:
              'The types of metrics for which to retrieve dimensions. Valid values include <code>db.load</code>.',
          }),
      ),
    }),
  )
  .output(ListAvailableResourceDimensionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
