import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Id: v.intersect([
        DataSourceIdSchema,
        v.pipe(v.any(), v.description('The identifier of the data source connector.')),
      ]),
      IndexId: v.intersect([
        IndexIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the index used with the data source connector.'),
        ),
      ]),
      StartTimeFilter: v.optional(
        v.intersect([
          TimeRangeSchema,
          v.pipe(
            v.any(),
            v.description(
              'When specified, the synchronization jobs returned in the list are limited to jobs between the specified dates.',
            ),
          ),
        ]),
      ),
      StatusFilter: v.optional(
        v.intersect([
          DataSourceSyncJobStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Only returns synchronization jobs with the <code>Status</code> field equal to the specified status.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListDataSourceSyncJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
