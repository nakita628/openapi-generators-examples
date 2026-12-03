import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopPipelineExecutionInputSchema, StopPipelineExecutionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709StopPipelineExecutionRouter = t.router({
  postXAmzTargetCodePipeline20150709StopPipelineExecution: t.procedure
    .input(Schema.toStandardSchemaV1(StopPipelineExecutionInputSchema))
    .output(Schema.toStandardSchemaV1(StopPipelineExecutionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
