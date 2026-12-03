import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListPipelineParametersForExecutionResponseSchema,
  PipelineExecutionArnSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListPipelineParametersForExecutionRouter = t.router({
  postXAmzTargetSageMakerListPipelineParametersForExecution: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        PipelineExecutionArn: v.intersect([
          PipelineExecutionArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the pipeline execution.'),
          ),
        ]),
      }),
    )
    .output(ListPipelineParametersForExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
