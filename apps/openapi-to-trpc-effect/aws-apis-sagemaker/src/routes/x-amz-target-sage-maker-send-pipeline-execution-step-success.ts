import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SendPipelineExecutionStepSuccessRequestSchema,
  SendPipelineExecutionStepSuccessResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerSendPipelineExecutionStepSuccessRouter = t.router({
  postXAmzTargetSageMakerSendPipelineExecutionStepSuccess: t.procedure
    .input(Schema.toStandardSchemaV1(SendPipelineExecutionStepSuccessRequestSchema))
    .output(Schema.toStandardSchemaV1(SendPipelineExecutionStepSuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
