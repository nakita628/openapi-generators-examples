import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      NameContains: v.optional(
        v.intersect([
          NameContainsSchema,
          v.pipe(
            v.any(),
            v.description('Selects inference experiments whose names contain this name.'),
          ),
        ]),
      ),
      Type: v.optional(
        v.intersect([
          InferenceExperimentTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Selects inference experiments of this type. For the possible types of inference experiments, see <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateInferenceExperiment.html">CreateInferenceExperiment</a>. ',
            ),
          ),
        ]),
      ),
      StatusEquals: v.optional(
        v.intersect([
          InferenceExperimentStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Selects inference experiments which are in this status. For the possible statuses, see <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeInferenceExperiment.html">DescribeInferenceExperiment</a>. ',
            ),
          ),
        ]),
      ),
      CreationTimeAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('Selects inference experiments which were created after this timestamp.'),
          ),
        ]),
      ),
      CreationTimeBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'Selects inference experiments which were created before this timestamp.',
            ),
          ),
        ]),
      ),
      LastModifiedTimeAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'Selects inference experiments which were last modified after this timestamp.',
            ),
          ),
        ]),
      ),
      LastModifiedTimeBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'Selects inference experiments which were last modified before this timestamp.',
            ),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          SortInferenceExperimentsBySchema,
          v.pipe(
            v.any(),
            v.description('The column by which to sort the listed inference experiments.'),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(v.any(), v.description('The direction of sorting (ascending or descending).')),
        ]),
      ),
    }),
  )
  .output(ListInferenceExperimentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
