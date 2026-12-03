import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreationTimeSchema,
  LastModifiedTimeSchema,
  ListInferenceRecommendationsJobsResponseSchema,
  ListInferenceRecommendationsJobsSortBySchema,
  NameContainsSchema,
  RecommendationJobStatusSchema,
  SortOrderSchema,
} from '../components'

export const postXAmzTargetSageMakerListInferenceRecommendationsJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs',
    description: 'Lists recommendation jobs that satisfy various filters.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'CreationTimeAfter?': type(CreationTimeSchema).and(
        type('unknown').describe(
          'A filter that returns only jobs created after the specified time (timestamp).',
        ),
      ),
      'CreationTimeBefore?': type(CreationTimeSchema).and(
        type('unknown').describe(
          'A filter that returns only jobs created before the specified time (timestamp).',
        ),
      ),
      'LastModifiedTimeAfter?': type(LastModifiedTimeSchema).and(
        type('unknown').describe(
          'A filter that returns only jobs that were last modified after the specified time (timestamp).',
        ),
      ),
      'LastModifiedTimeBefore?': type(LastModifiedTimeSchema).and(
        type('unknown').describe(
          'A filter that returns only jobs that were last modified before the specified time (timestamp).',
        ),
      ),
      'NameContains?': type(NameContainsSchema).and(
        type('unknown').describe(
          'A string in the job name. This filter returns only recommendations whose name contains the specified string.',
        ),
      ),
      'StatusEquals?': type(RecommendationJobStatusSchema).and(
        type('unknown').describe(
          'A filter that retrieves only inference recommendations jobs with a specific status.',
        ),
      ),
      'SortBy?': type(ListInferenceRecommendationsJobsSortBySchema).and(
        type('unknown').describe('The parameter by which to sort the results.'),
      ),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe('The sort order for the results.'),
      ),
    }),
  )
  .output(ListInferenceRecommendationsJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
