import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      HyperParameterTuningJobName: v.intersect([
        HyperParameterTuningJobNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the tuning job whose training jobs you want to list.'),
        ),
      ]),
      StatusEquals: v.optional(
        v.intersect([
          TrainingJobStatusSchema,
          v.pipe(
            v.any(),
            v.description('A filter that returns only training jobs with the specified status.'),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          TrainingJobSortByOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The field to sort results by. The default is <code>Name</code>.</p> <p>If the value of this field is <code>FinalObjectiveMetricValue</code>, any training jobs that did not return an objective metric are not listed.</p>',
            ),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(
            v.any(),
            v.description('The sort order for results. The default is <code>Ascending</code>.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListTrainingJobsForHyperParameterTuningJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
