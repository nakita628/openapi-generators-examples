import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ActionExecutionFilterSchema,
  ListActionExecutionsOutputSchema,
  PipelineNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709ListActionExecutionsRouter = t.router({
  postXAmzTargetCodePipeline20150709ListActionExecutions: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        pipelineName: v.intersect([
          PipelineNameSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The name of the pipeline for which you want to list action execution history.',
            ),
          ),
        ]),
        filter: v.optional(
          v.intersect([
            ActionExecutionFilterSchema,
            v.pipe(
              v.any(),
              v.description('Input information used to filter action execution history.'),
            ),
          ]),
        ),
      }),
    )
    .output(ListActionExecutionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
