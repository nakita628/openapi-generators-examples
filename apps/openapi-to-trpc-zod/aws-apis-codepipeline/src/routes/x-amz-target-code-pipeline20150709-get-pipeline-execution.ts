import { initTRPC, TRPCError } from '@trpc/server'
import { GetPipelineExecutionInputSchema, GetPipelineExecutionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709GetPipelineExecutionRouter = t.router({
  postXAmzTargetCodePipeline20150709GetPipelineExecution: t.procedure
    .input(GetPipelineExecutionInputSchema)
    .output(GetPipelineExecutionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
