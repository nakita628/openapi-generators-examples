import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  InferenceExperimentStatusSchema,
  InferenceExperimentTypeSchema,
  ListInferenceExperimentsResponseSchema,
  NameContainsSchema,
  SortInferenceExperimentsBySchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListInferenceExperiments = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListInferenceExperiments',
    description: 'Returns the list of all inference experiments.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'NameContains?': type(NameContainsSchema).and(
        type('unknown').describe('Selects inference experiments whose names contain this name.'),
      ),
      'Type?': type(InferenceExperimentTypeSchema).and(
        type('unknown').describe(
          ' Selects inference experiments of this type. For the possible types of inference experiments, see <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateInferenceExperiment.html">CreateInferenceExperiment</a>. ',
        ),
      ),
      'StatusEquals?': type(InferenceExperimentStatusSchema).and(
        type('unknown').describe(
          ' Selects inference experiments which are in this status. For the possible statuses, see <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeInferenceExperiment.html">DescribeInferenceExperiment</a>. ',
        ),
      ),
      'CreationTimeAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'Selects inference experiments which were created after this timestamp.',
        ),
      ),
      'CreationTimeBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'Selects inference experiments which were created before this timestamp.',
        ),
      ),
      'LastModifiedTimeAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'Selects inference experiments which were last modified after this timestamp.',
        ),
      ),
      'LastModifiedTimeBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'Selects inference experiments which were last modified before this timestamp.',
        ),
      ),
      'SortBy?': type(SortInferenceExperimentsBySchema).and(
        type('unknown').describe('The column by which to sort the listed inference experiments.'),
      ),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe('The direction of sorting (ascending or descending).'),
      ),
    }),
  )
  .output(ListInferenceExperimentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
