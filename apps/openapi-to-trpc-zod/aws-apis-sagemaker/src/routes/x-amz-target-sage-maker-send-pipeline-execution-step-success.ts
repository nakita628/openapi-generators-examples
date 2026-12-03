import { initTRPC, TRPCError } from '@trpc/server'
import {
  SendPipelineExecutionStepSuccessRequestSchema,
  SendPipelineExecutionStepSuccessResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerSendPipelineExecutionStepSuccessRouter = t.router({
  postXAmzTargetSageMakerSendPipelineExecutionStepSuccess: t.procedure
    .input(SendPipelineExecutionStepSuccessRequestSchema)
    .output(SendPipelineExecutionStepSuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
