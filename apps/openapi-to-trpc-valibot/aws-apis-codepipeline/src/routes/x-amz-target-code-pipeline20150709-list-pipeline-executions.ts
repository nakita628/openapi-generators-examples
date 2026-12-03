import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListPipelineExecutionsOutputSchema, PipelineNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709ListPipelineExecutionsRouter = t.router({
  postXAmzTargetCodePipeline20150709ListPipelineExecutions: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        pipelineName: v.intersect([
          PipelineNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the pipeline for which you want to get execution summary information.',
            ),
          ),
        ]),
      }),
    )
    .output(ListPipelineExecutionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
