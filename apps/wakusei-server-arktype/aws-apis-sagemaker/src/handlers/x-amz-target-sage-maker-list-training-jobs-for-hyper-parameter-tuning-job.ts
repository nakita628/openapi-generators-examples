import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  HyperParameterTuningJobNameSchema,
  ListTrainingJobsForHyperParameterTuningJobResponseSchema,
  SortOrderSchema,
  TrainingJobSortByOptionsSchema,
  TrainingJobStatusSchema,
} from '../components'

export const postXAmzTargetSageMakerListTrainingJobsForHyperParameterTuningJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListTrainingJobsForHyperParameterTuningJob',
    description:
      'Gets a list of <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_TrainingJobSummary.html">TrainingJobSummary</a> objects that describe the training jobs that a hyperparameter tuning job launched.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      HyperParameterTuningJobName: type(HyperParameterTuningJobNameSchema).and(
        type('unknown').describe(
          'The name of the tuning job whose training jobs you want to list.',
        ),
      ),
      'StatusEquals?': type(TrainingJobStatusSchema).and(
        type('unknown').describe(
          'A filter that returns only training jobs with the specified status.',
        ),
      ),
      'SortBy?': type(TrainingJobSortByOptionsSchema).and(
        type('unknown').describe(
          '<p>The field to sort results by. The default is <code>Name</code>.</p> <p>If the value of this field is <code>FinalObjectiveMetricValue</code>, any training jobs that did not return an objective metric are not listed.</p>',
        ),
      ),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe(
          'The sort order for results. The default is <code>Ascending</code>.',
        ),
      ),
    }),
  )
  .output(ListTrainingJobsForHyperParameterTuningJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
