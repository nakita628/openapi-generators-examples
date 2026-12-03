import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListTransformJobsResponseSchema,
  NameContainsSchema,
  SortBySchema,
  SortOrderSchema,
  TimestampSchema,
  TransformJobStatusSchema,
} from '../components'

export const postXAmzTargetSageMakerListTransformJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListTransformJobs',
    description: 'Lists transform jobs.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'CreationTimeAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only transform jobs created after the specified time.',
        ),
      ),
      'CreationTimeBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only transform jobs created before the specified time.',
        ),
      ),
      'LastModifiedTimeAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only transform jobs modified after the specified time.',
        ),
      ),
      'LastModifiedTimeBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only transform jobs modified before the specified time.',
        ),
      ),
      'NameContains?': type(NameContainsSchema).and(
        type('unknown').describe(
          'A string in the transform job name. This filter returns only transform jobs whose name contains the specified string.',
        ),
      ),
      'StatusEquals?': type(TransformJobStatusSchema).and(
        type('unknown').describe(
          'A filter that retrieves only transform jobs with a specific status.',
        ),
      ),
      'SortBy?': type(SortBySchema).and(
        type('unknown').describe(
          'The field to sort results by. The default is <code>CreationTime</code>.',
        ),
      ),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe(
          'The sort order for results. The default is <code>Descending</code>.',
        ),
      ),
    }),
  )
  .output(ListTransformJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
