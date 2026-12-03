import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const XAmzTargetSageMakerListInferenceExperimentsRouter = t.router({
  postXAmzTargetSageMakerListInferenceExperiments: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          NameContains: v.intersect([
            NameContainsSchema,
            v.pipe(
              v.any(),
              v.description('Selects inference experiments whose names contain this name.'),
            ),
          ]),
          Type: v.intersect([
            InferenceExperimentTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                ' Selects inference experiments of this type. For the possible types of inference experiments, see <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateInferenceExperiment.html">CreateInferenceExperiment</a>. ',
              ),
            ),
          ]),
          StatusEquals: v.intersect([
            InferenceExperimentStatusSchema,
            v.pipe(
              v.any(),
              v.description(
                ' Selects inference experiments which are in this status. For the possible statuses, see <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeInferenceExperiment.html">DescribeInferenceExperiment</a>. ',
              ),
            ),
          ]),
          CreationTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'Selects inference experiments which were created after this timestamp.',
              ),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'Selects inference experiments which were created before this timestamp.',
              ),
            ),
          ]),
          LastModifiedTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'Selects inference experiments which were last modified after this timestamp.',
              ),
            ),
          ]),
          LastModifiedTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'Selects inference experiments which were last modified before this timestamp.',
              ),
            ),
          ]),
          SortBy: v.intersect([
            SortInferenceExperimentsBySchema,
            v.pipe(
              v.any(),
              v.description('The column by which to sort the listed inference experiments.'),
            ),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(v.any(), v.description('The direction of sorting (ascending or descending).')),
          ]),
        }),
      ),
    )
    .output(ListInferenceExperimentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
