import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      HyperParameterTuningJobName: z.intersection(
        HyperParameterTuningJobNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the tuning job whose training jobs you want to list.',
          }),
      ),
      StatusEquals: z
        .intersection(
          TrainingJobStatusSchema,
          z
            .any()
            .meta({
              description: 'A filter that returns only training jobs with the specified status.',
            }),
        )
        .exactOptional(),
      SortBy: z
        .intersection(
          TrainingJobSortByOptionsSchema,
          z
            .any()
            .meta({
              description:
                '<p>The field to sort results by. The default is <code>Name</code>.</p> <p>If the value of this field is <code>FinalObjectiveMetricValue</code>, any training jobs that did not return an objective metric are not listed.</p>',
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
    }),
  )
  .output(ListTrainingJobsForHyperParameterTuningJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
