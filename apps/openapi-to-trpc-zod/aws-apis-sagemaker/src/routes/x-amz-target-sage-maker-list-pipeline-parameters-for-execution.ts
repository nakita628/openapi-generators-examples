import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListPipelineParametersForExecutionResponseSchema,
  PipelineExecutionArnSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListPipelineParametersForExecutionRouter = t.router({
  postXAmzTargetSageMakerListPipelineParametersForExecution: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        PipelineExecutionArn: z.intersection(
          PipelineExecutionArnSchema,
          z
            .any()
            .meta({ description: 'The Amazon Resource Name (ARN) of the pipeline execution.' }),
        ),
      }),
    )
    .output(ListPipelineParametersForExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
