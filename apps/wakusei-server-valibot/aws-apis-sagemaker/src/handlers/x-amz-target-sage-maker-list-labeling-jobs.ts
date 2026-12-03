import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  LabelingJobStatusSchema,
  ListLabelingJobsResponseSchema,
  NameContainsSchema,
  SortBySchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListLabelingJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListLabelingJobs',
    description: 'Gets a list of labeling jobs.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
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
      LastModifiedTimeAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only labeling jobs modified after the specified time (timestamp).',
            ),
          ),
        ]),
      ),
      LastModifiedTimeBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only labeling jobs modified before the specified time (timestamp).',
            ),
          ),
        ]),
      ),
      NameContains: v.optional(
        v.intersect([
          NameContainsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A string in the labeling job name. This filter returns only labeling jobs whose name contains the specified string.',
            ),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          SortBySchema,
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
      StatusEquals: v.optional(
        v.intersect([
          LabelingJobStatusSchema,
          v.pipe(
            v.any(),
            v.description('A filter that retrieves only labeling jobs with a specific status.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListLabelingJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
