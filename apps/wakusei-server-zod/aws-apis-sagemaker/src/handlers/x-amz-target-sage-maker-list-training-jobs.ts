import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListTrainingJobsResponseSchema,
  NameContainsSchema,
  SortBySchema,
  SortOrderSchema,
  TimestampSchema,
  TrainingJobStatusSchema,
  WarmPoolResourceStatusSchema,
} from '../components'

export const postXAmzTargetSageMakerListTrainingJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListTrainingJobs',
    description:
      '<p>Lists training jobs.</p> <note> <p>When <code>StatusEquals</code> and <code>MaxResults</code> are set at the same time, the <code>MaxResults</code> number of training jobs are first retrieved ignoring the <code>StatusEquals</code> parameter and then they are filtered by the <code>StatusEquals</code> parameter, which is returned as a response.</p> <p>For example, if <code>ListTrainingJobs</code> is invoked with the following parameters:</p> <p> <code>{ ... MaxResults: 100, StatusEquals: InProgress ... }</code> </p> <p>First, 100 trainings jobs with any status, including those other than <code>InProgress</code>, are selected (sorted according to the creation time, from the most current to the oldest). Next, those with a status of <code>InProgress</code> are returned.</p> <p>You can quickly test the API using the following Amazon Web Services CLI code.</p> <p> <code>aws sagemaker list-training-jobs --max-results 100 --status-equals InProgress</code> </p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      CreationTimeAfter: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only training jobs created after the specified time (timestamp).',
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
                'A filter that returns only training jobs created before the specified time (timestamp).',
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
                'A filter that returns only training jobs modified after the specified time (timestamp).',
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
                'A filter that returns only training jobs modified before the specified time (timestamp).',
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
                'A string in the training job name. This filter returns only training jobs whose name contains the specified string.',
            }),
        )
        .exactOptional(),
      StatusEquals: z
        .intersection(
          TrainingJobStatusSchema,
          z
            .any()
            .meta({
              description: 'A filter that retrieves only training jobs with a specific status.',
            }),
        )
        .exactOptional(),
      SortBy: z
        .intersection(
          SortBySchema,
          z
            .any()
            .meta({
              description:
                'The field to sort results by. The default is <code>CreationTime</code>.',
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
      WarmPoolStatusEquals: z
        .intersection(
          WarmPoolResourceStatusSchema,
          z
            .any()
            .meta({
              description:
                'A filter that retrieves only training jobs with a specific warm pool status.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListTrainingJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
