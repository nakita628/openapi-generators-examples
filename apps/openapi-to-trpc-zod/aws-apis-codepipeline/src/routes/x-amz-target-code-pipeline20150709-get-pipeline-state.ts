import { initTRPC, TRPCError } from '@trpc/server'
import { GetPipelineStateInputSchema, GetPipelineStateOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709GetPipelineStateRouter = t.router({
  postXAmzTargetCodePipeline20150709GetPipelineState: t.procedure
    .input(GetPipelineStateInputSchema)
    .output(GetPipelineStateOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
