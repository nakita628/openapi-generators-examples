import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartPipelineExecutionInputSchema,
  StartPipelineExecutionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709StartPipelineExecutionRouter = t.router({
  postXAmzTargetCodePipeline20150709StartPipelineExecution: t.procedure
    .input(Schema.toStandardSchemaV1(StartPipelineExecutionInputSchema))
    .output(Schema.toStandardSchemaV1(StartPipelineExecutionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
