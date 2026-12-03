import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  JobReferenceCodeContainsSchema,
  ListLabelingJobsForWorkteamResponseSchema,
  ListLabelingJobsForWorkteamSortByOptionsSchema,
  SortOrderSchema,
  TimestampSchema,
  WorkteamArnSchema,
} from '../components'

export const postXAmzTargetSageMakerListLabelingJobsForWorkteam = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam',
    description: 'Gets a list of labeling jobs assigned to a specified work team.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      WorkteamArn: v.intersect([
        WorkteamArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the work team for which you want to see labeling jobs for.',
          ),
        ),
      ]),
      CreationTimeAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only labeling jobs created after the specified time (timestamp).',
            ),
          ),
        ]),
      ),
      CreationTimeBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only labeling jobs created before the specified time (timestamp).',
            ),
          ),
        ]),
      ),
      JobReferenceCodeContains: v.optional(
        v.intersect([
          JobReferenceCodeContainsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter the limits jobs to only the ones whose job reference code contains the specified string.',
            ),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          ListLabelingJobsForWorkteamSortByOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The field to sort results by. The default is <code>CreationTime</code>.',
            ),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(
            v.any(),
            v.description('The sort order for results. The default is <code>Ascending</code>.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListLabelingJobsForWorkteamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
