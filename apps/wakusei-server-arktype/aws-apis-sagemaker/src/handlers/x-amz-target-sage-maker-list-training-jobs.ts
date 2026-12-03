import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'CreationTimeAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only training jobs created after the specified time (timestamp).',
        ),
      ),
      'CreationTimeBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only training jobs created before the specified time (timestamp).',
        ),
      ),
      'LastModifiedTimeAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only training jobs modified after the specified time (timestamp).',
        ),
      ),
      'LastModifiedTimeBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only training jobs modified before the specified time (timestamp).',
        ),
      ),
      'NameContains?': type(NameContainsSchema).and(
        type('unknown').describe(
          'A string in the training job name. This filter returns only training jobs whose name contains the specified string.',
        ),
      ),
      'StatusEquals?': type(TrainingJobStatusSchema).and(
        type('unknown').describe(
          'A filter that retrieves only training jobs with a specific status.',
        ),
      ),
      'SortBy?': type(SortBySchema).and(
        type('unknown').describe(
          'The field to sort results by. The default is <code>CreationTime</code>.',
        ),
      ),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe(
          'The sort order for results. The default is <code>Ascending</code>.',
        ),
      ),
      'WarmPoolStatusEquals?': type(WarmPoolResourceStatusSchema).and(
        type('unknown').describe(
          'A filter that retrieves only training jobs with a specific warm pool status.',
        ),
      ),
    }),
  )
  .output(ListTrainingJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
