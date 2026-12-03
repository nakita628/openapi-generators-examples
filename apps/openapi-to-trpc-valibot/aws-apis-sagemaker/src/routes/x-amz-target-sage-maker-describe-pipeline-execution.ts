import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribePipelineExecutionRequestSchema,
  DescribePipelineExecutionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribePipelineExecutionRouter = t.router({
  postXAmzTargetSageMakerDescribePipelineExecution: t.procedure
    .input(DescribePipelineExecutionRequestSchema)
    .output(DescribePipelineExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
