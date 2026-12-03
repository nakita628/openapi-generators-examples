import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'SortBy?': type(HyperParameterTuningJobSortByOptionsSchema).and(
        type('unknown').describe('The field to sort results by. The default is <code>Name</code>.'),
      ),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe(
          'The sort order for results. The default is <code>Ascending</code>.',
        ),
      ),
      'NameContains?': type(NameContainsSchema).and(
        type('unknown').describe(
          'A string in the tuning job name. This filter returns only tuning jobs whose name contains the specified string.',
        ),
      ),
      'CreationTimeAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only tuning jobs that were created after the specified time.',
        ),
      ),
      'CreationTimeBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only tuning jobs that were created before the specified time.',
        ),
      ),
      'LastModifiedTimeAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only tuning jobs that were modified after the specified time.',
        ),
      ),
      'LastModifiedTimeBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only tuning jobs that were modified before the specified time.',
        ),
      ),
      'StatusEquals?': type(HyperParameterTuningJobStatusSchema).and(
        type('unknown').describe(
          'A filter that returns only tuning jobs with the specified status.',
        ),
      ),
    }),
  )
  .output(ListHyperParameterTuningJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
