import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListPipelineExecutionsResponseSchema,
  PipelineNameOrArnSchema,
  SortOrderSchema,
  SortPipelineExecutionsBySchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListPipelineExecutionsRouter = t.router({
  postXAmzTargetSageMakerListPipelineExecutions: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        PipelineName: v.intersect([
          PipelineNameOrArnSchema,
          v.pipe(v.any(), v.description('The name of the pipeline.')),
        ]),
        CreatedAfter: v.optional(
          v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns the pipeline executions that were created after a specified time.',
              ),
            ),
          ]),
        ),
        CreatedBefore: v.optional(
          v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns the pipeline executions that were created before a specified time.',
              ),
            ),
          ]),
        ),
        SortBy: v.optional(
          v.intersect([
            SortPipelineExecutionsBySchema,
            v.pipe(
              v.any(),
              v.description(
                'The field by which to sort results. The default is <code>CreatedTime</code>.',
              ),
            ),
          ]),
        ),
        SortOrder: v.optional(
          v.intersect([
            SortOrderSchema,
            v.pipe(v.any(), v.description('The sort order for results.')),
          ]),
        ),
      }),
    )
    .output(ListPipelineExecutionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
