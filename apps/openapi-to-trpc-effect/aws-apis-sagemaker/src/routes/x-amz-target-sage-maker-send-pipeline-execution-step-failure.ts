import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SendPipelineExecutionStepFailureRequestSchema,
  SendPipelineExecutionStepFailureResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerSendPipelineExecutionStepFailureRouter = t.router({
  postXAmzTargetSageMakerSendPipelineExecutionStepFailure: t.procedure
    .input(Schema.toStandardSchemaV1(SendPipelineExecutionStepFailureRequestSchema))
    .output(Schema.toStandardSchemaV1(SendPipelineExecutionStepFailureResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
