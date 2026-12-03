import { os } from '@orpc/server'
import * as z from 'zod'
import {
  HyperParameterTuningJobSortByOptionsSchema,
  HyperParameterTuningJobStatusSchema,
  ListHyperParameterTuningJobsResponseSchema,
  NameContainsSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListHyperParameterTuningJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs',
    description:
      'Gets a list of <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_HyperParameterTuningJobSummary.html">HyperParameterTuningJobSummary</a> objects that describe the hyperparameter tuning jobs launched in your account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      SortBy: z
        .intersection(
          HyperParameterTuningJobSortByOptionsSchema,
          z
            .any()
            .meta({
              description: 'The field to sort results by. The default is <code>Name</code>.',
            }),
        )
        .exactOptional(),
      SortOrder: z
        .intersection(
          SortOrderSchema,
          z
            .any()
            .meta({
              description: 'The sort order for results. The default is <code>Ascending</code>.',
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
                'A string in the tuning job name. This filter returns only tuning jobs whose name contains the specified string.',
            }),
        )
        .exactOptional(),
      CreationTimeAfter: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only tuning jobs that were created after the specified time.',
            }),
        )
        .exactOptional(),
      CreationTimeBefore: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only tuning jobs that were created before the specified time.',
            }),
        )
        .exactOptional(),
      LastModifiedTimeAfter: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only tuning jobs that were modified after the specified time.',
            }),
        )
        .exactOptional(),
      LastModifiedTimeBefore: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only tuning jobs that were modified before the specified time.',
            }),
        )
        .exactOptional(),
      StatusEquals: z
        .intersection(
          HyperParameterTuningJobStatusSchema,
          z
            .any()
            .meta({
              description: 'A filter that returns only tuning jobs with the specified status.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListHyperParameterTuningJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
