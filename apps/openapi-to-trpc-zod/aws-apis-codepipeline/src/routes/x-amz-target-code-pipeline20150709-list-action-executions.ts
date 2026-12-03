import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ActionExecutionFilterSchema,
  ListActionExecutionsOutputSchema,
  PipelineNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709ListActionExecutionsRouter = t.router({
  postXAmzTargetCodePipeline20150709ListActionExecutions: t.procedure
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
                ' The name of the pipeline for which you want to list action execution history.',
            }),
        ),
        filter: z
          .intersection(
            ActionExecutionFilterSchema,
            z
              .any()
              .meta({ description: 'Input information used to filter action execution history.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListActionExecutionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
