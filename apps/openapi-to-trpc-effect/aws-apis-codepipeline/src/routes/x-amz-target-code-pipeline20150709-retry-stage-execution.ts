import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RetryStageExecutionInputSchema, RetryStageExecutionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709RetryStageExecutionRouter = t.router({
  postXAmzTargetCodePipeline20150709RetryStageExecution: t.procedure
    .input(Schema.toStandardSchemaV1(RetryStageExecutionInputSchema))
    .output(Schema.toStandardSchemaV1(RetryStageExecutionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
