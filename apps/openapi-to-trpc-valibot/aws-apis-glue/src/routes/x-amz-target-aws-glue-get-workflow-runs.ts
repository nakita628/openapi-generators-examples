import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetWorkflowRunsResponseSchema,
  NameStringSchema,
  NullableBooleanSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetWorkflowRunsRouter = t.router({
  postXAmzTargetAWSGlueGetWorkflowRuns: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Name: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description('Name of the workflow whose metadata of runs should be returned.'),
          ),
        ]),
        IncludeGraph: v.optional(
          v.intersect([
            NullableBooleanSchema,
            v.pipe(
              v.any(),
              v.description('Specifies whether to include the workflow graph in response or not.'),
            ),
          ]),
        ),
      }),
    )
    .output(GetWorkflowRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
