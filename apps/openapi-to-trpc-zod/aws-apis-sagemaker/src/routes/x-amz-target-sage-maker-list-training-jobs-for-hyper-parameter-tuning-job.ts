import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  HyperParameterTuningJobNameSchema,
  ListTrainingJobsForHyperParameterTuningJobResponseSchema,
  SortOrderSchema,
  TrainingJobSortByOptionsSchema,
  TrainingJobStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListTrainingJobsForHyperParameterTuningJobRouter = t.router({
  postXAmzTargetSageMakerListTrainingJobsForHyperParameterTuningJob: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
