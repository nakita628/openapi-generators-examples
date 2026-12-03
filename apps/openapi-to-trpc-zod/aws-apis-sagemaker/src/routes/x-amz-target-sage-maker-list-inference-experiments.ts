import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        NameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({
                description: 'Selects inference experiments whose names contain this name.',
              }),
          )
          .exactOptional(),
        Type: z
          .intersection(
            InferenceExperimentTypeSchema,
            z
              .any()
              .meta({
                description:
                  ' Selects inference experiments of this type. For the possible types of inference experiments, see <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateInferenceExperiment.html">CreateInferenceExperiment</a>. ',
              }),
          )
          .exactOptional(),
        StatusEquals: z
          .intersection(
            InferenceExperimentStatusSchema,
            z
              .any()
              .meta({
                description:
                  ' Selects inference experiments which are in this status. For the possible statuses, see <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeInferenceExperiment.html">DescribeInferenceExperiment</a>. ',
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
                  'Selects inference experiments which were created after this timestamp.',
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
                  'Selects inference experiments which were created before this timestamp.',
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
                  'Selects inference experiments which were last modified after this timestamp.',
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
                  'Selects inference experiments which were last modified before this timestamp.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortInferenceExperimentsBySchema,
            z
              .any()
              .meta({
                description: 'The column by which to sort the listed inference experiments.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z.any().meta({ description: 'The direction of sorting (ascending or descending).' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListInferenceExperimentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
