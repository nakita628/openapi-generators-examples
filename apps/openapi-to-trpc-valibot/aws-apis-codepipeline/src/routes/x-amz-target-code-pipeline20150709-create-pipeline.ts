import { initTRPC, TRPCError } from '@trpc/server'
import { CreatePipelineInputSchema, CreatePipelineOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709CreatePipelineRouter = t.router({
  postXAmzTargetCodePipeline20150709CreatePipeline: t.procedure
    .input(CreatePipelineInputSchema)
    .output(CreatePipelineOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
