import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        TransformId: v.intersect([
          HashStringSchema,
          v.pipe(
            v.any(),
            v.description('The unique identifier of the machine learning transform.'),
          ),
        ]),
        Filter: v.optional(
          v.intersect([
            TaskRunFilterCriteriaSchema,
            v.pipe(
              v.any(),
              v.description(
                'The filter criteria, in the <code>TaskRunFilterCriteria</code> structure, for the task run.',
              ),
            ),
          ]),
        ),
        Sort: v.optional(
          v.intersect([
            TaskRunSortCriteriaSchema,
            v.pipe(
              v.any(),
              v.description(
                'The sorting criteria, in the <code>TaskRunSortCriteria</code> structure, for the task run.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(GetMLTaskRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
