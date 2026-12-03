import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdatePipelineExecutionRequestSchema,
  UpdatePipelineExecutionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdatePipelineExecutionRouter = t.router({
  postXAmzTargetSageMakerUpdatePipelineExecution: t.procedure
    .input(UpdatePipelineExecutionRequestSchema)
    .output(UpdatePipelineExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
