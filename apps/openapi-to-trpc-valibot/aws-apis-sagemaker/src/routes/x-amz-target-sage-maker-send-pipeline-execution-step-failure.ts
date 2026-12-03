import { initTRPC, TRPCError } from '@trpc/server'
import {
  SendPipelineExecutionStepFailureRequestSchema,
  SendPipelineExecutionStepFailureResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerSendPipelineExecutionStepFailureRouter = t.router({
  postXAmzTargetSageMakerSendPipelineExecutionStepFailure: t.procedure
    .input(SendPipelineExecutionStepFailureRequestSchema)
    .output(SendPipelineExecutionStepFailureResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
