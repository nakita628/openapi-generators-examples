import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetMLTaskRunsResponseSchema,
  HashStringSchema,
  TaskRunFilterCriteriaSchema,
  TaskRunSortCriteriaSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetMLTaskRunsRouter = t.router({
  postXAmzTargetAWSGlueGetMLTaskRuns: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        TransformId: z.intersection(
          HashStringSchema,
          z.any().meta({ description: 'The unique identifier of the machine learning transform.' }),
        ),
        Filter: z
          .intersection(
            TaskRunFilterCriteriaSchema,
            z
              .any()
              .meta({
                description:
                  'The filter criteria, in the <code>TaskRunFilterCriteria</code> structure, for the task run.',
              }),
          )
          .exactOptional(),
        Sort: z
          .intersection(
            TaskRunSortCriteriaSchema,
            z
              .any()
              .meta({
                description:
                  'The sorting criteria, in the <code>TaskRunSortCriteria</code> structure, for the task run.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetMLTaskRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
