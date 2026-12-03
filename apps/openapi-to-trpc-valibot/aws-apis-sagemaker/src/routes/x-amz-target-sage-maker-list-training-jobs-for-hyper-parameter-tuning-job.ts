import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
