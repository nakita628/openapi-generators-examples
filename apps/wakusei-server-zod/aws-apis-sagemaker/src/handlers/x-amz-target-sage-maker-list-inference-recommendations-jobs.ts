import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      CreationTimeAfter: z
        .intersection(
          CreationTimeSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only jobs created after the specified time (timestamp).',
            }),
        )
        .exactOptional(),
      CreationTimeBefore: z
        .intersection(
          CreationTimeSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only jobs created before the specified time (timestamp).',
            }),
        )
        .exactOptional(),
      LastModifiedTimeAfter: z
        .intersection(
          LastModifiedTimeSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only jobs that were last modified after the specified time (timestamp).',
            }),
        )
        .exactOptional(),
      LastModifiedTimeBefore: z
        .intersection(
          LastModifiedTimeSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only jobs that were last modified before the specified time (timestamp).',
            }),
        )
        .exactOptional(),
      NameContains: z
        .intersection(
          NameContainsSchema,
          z
            .any()
            .meta({
              description:
                'A string in the job name. This filter returns only recommendations whose name contains the specified string.',
            }),
        )
        .exactOptional(),
      StatusEquals: z
        .intersection(
          RecommendationJobStatusSchema,
          z
            .any()
            .meta({
              description:
                'A filter that retrieves only inference recommendations jobs with a specific status.',
            }),
        )
        .exactOptional(),
      SortBy: z
        .intersection(
          ListInferenceRecommendationsJobsSortBySchema,
          z.any().meta({ description: 'The parameter by which to sort the results.' }),
        )
        .exactOptional(),
      SortOrder: z
        .intersection(
          SortOrderSchema,
          z.any().meta({ description: 'The sort order for the results.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListInferenceRecommendationsJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
