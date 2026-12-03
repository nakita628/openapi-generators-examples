import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      CreationTimeAfter: v.optional(
        v.intersect([
          CreationTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only jobs created after the specified time (timestamp).',
            ),
          ),
        ]),
      ),
      CreationTimeBefore: v.optional(
        v.intersect([
          CreationTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only jobs created before the specified time (timestamp).',
            ),
          ),
        ]),
      ),
      LastModifiedTimeAfter: v.optional(
        v.intersect([
          LastModifiedTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only jobs that were last modified after the specified time (timestamp).',
            ),
          ),
        ]),
      ),
      LastModifiedTimeBefore: v.optional(
        v.intersect([
          LastModifiedTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only jobs that were last modified before the specified time (timestamp).',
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
              'A string in the job name. This filter returns only recommendations whose name contains the specified string.',
            ),
          ),
        ]),
      ),
      StatusEquals: v.optional(
        v.intersect([
          RecommendationJobStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that retrieves only inference recommendations jobs with a specific status.',
            ),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          ListInferenceRecommendationsJobsSortBySchema,
          v.pipe(v.any(), v.description('The parameter by which to sort the results.')),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(v.any(), v.description('The sort order for the results.')),
        ]),
      ),
    }),
  )
  .output(ListInferenceRecommendationsJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
