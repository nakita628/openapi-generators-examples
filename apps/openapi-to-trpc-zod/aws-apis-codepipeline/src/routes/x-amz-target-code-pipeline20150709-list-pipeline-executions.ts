import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListPipelineExecutionsOutputSchema, PipelineNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709ListPipelineExecutionsRouter = t.router({
  postXAmzTargetCodePipeline20150709ListPipelineExecutions: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        pipelineName: z.intersection(
          PipelineNameSchema,
          z
            .any()
            .meta({
              description:
                'The name of the pipeline for which you want to get execution summary information.',
            }),
        ),
      }),
    )
    .output(ListPipelineExecutionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
