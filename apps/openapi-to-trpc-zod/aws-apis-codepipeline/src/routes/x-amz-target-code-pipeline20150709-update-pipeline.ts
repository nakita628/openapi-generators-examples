import { initTRPC, TRPCError } from '@trpc/server'
import { UpdatePipelineInputSchema, UpdatePipelineOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709UpdatePipelineRouter = t.router({
  postXAmzTargetCodePipeline20150709UpdatePipeline: t.procedure
    .input(UpdatePipelineInputSchema)
    .output(UpdatePipelineOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
