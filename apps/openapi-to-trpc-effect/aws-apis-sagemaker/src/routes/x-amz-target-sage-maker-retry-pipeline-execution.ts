import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RetryPipelineExecutionRequestSchema,
  RetryPipelineExecutionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerRetryPipelineExecutionRouter = t.router({
  postXAmzTargetSageMakerRetryPipelineExecution: t.procedure
    .input(Schema.toStandardSchemaV1(RetryPipelineExecutionRequestSchema))
    .output(Schema.toStandardSchemaV1(RetryPipelineExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
