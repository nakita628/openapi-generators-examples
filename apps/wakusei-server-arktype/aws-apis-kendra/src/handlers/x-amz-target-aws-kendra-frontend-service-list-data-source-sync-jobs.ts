import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DataSourceIdSchema,
  DataSourceSyncJobStatusSchema,
  IndexIdSchema,
  ListDataSourceSyncJobsResponseSchema,
  TimeRangeSchema,
} from '../components'

export const postXAmzTargetAWSKendraFrontendServiceListDataSourceSyncJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.ListDataSourceSyncJobs',
    description: 'Gets statistics about synchronizing a data source connector.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Id: type(DataSourceIdSchema).and(
        type('unknown').describe('The identifier of the data source connector.'),
      ),
      IndexId: type(IndexIdSchema).and(
        type('unknown').describe(
          'The identifier of the index used with the data source connector.',
        ),
      ),
      'StartTimeFilter?': type(TimeRangeSchema).and(
        type('unknown').describe(
          'When specified, the synchronization jobs returned in the list are limited to jobs between the specified dates.',
        ),
      ),
      'StatusFilter?': type(DataSourceSyncJobStatusSchema).and(
        type('unknown').describe(
          'Only returns synchronization jobs with the <code>Status</code> field equal to the specified status.',
        ),
      ),
    }),
  )
  .output(ListDataSourceSyncJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
