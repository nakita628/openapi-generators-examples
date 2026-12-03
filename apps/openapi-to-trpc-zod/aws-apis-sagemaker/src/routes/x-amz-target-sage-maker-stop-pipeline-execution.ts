import { initTRPC, TRPCError } from '@trpc/server'
import {
  StopPipelineExecutionRequestSchema,
  StopPipelineExecutionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStopPipelineExecutionRouter = t.router({
  postXAmzTargetSageMakerStopPipelineExecution: t.procedure
    .input(StopPipelineExecutionRequestSchema)
    .output(StopPipelineExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
