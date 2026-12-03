import { initTRPC, TRPCError } from '@trpc/server'
import { DeletePipelineInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709DeletePipelineRouter = t.router({
  postXAmzTargetCodePipeline20150709DeletePipeline: t.procedure
    .input(DeletePipelineInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
