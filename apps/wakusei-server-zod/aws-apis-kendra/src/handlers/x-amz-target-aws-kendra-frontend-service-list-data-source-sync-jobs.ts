import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Id: z.intersection(
        DataSourceIdSchema,
        z.any().meta({ description: 'The identifier of the data source connector.' }),
      ),
      IndexId: z.intersection(
        IndexIdSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the index used with the data source connector.',
          }),
      ),
      StartTimeFilter: z
        .intersection(
          TimeRangeSchema,
          z
            .any()
            .meta({
              description:
                'When specified, the synchronization jobs returned in the list are limited to jobs between the specified dates.',
            }),
        )
        .exactOptional(),
      StatusFilter: z
        .intersection(
          DataSourceSyncJobStatusSchema,
          z
            .any()
            .meta({
              description:
                'Only returns synchronization jobs with the <code>Status</code> field equal to the specified status.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListDataSourceSyncJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
