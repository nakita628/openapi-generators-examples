import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetPipelineExecutionInputSchema, GetPipelineExecutionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709GetPipelineExecutionRouter = t.router({
  postXAmzTargetCodePipeline20150709GetPipelineExecution: t.procedure
    .input(Schema.toStandardSchemaV1(GetPipelineExecutionInputSchema))
    .output(Schema.toStandardSchemaV1(GetPipelineExecutionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
