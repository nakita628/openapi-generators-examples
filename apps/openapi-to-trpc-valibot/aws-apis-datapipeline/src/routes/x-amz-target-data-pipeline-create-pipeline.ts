import { initTRPC, TRPCError } from '@trpc/server'
import { CreatePipelineInputSchema, CreatePipelineOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineCreatePipelineRouter = t.router({
  postXAmzTargetDataPipelineCreatePipeline: t.procedure
    .input(CreatePipelineInputSchema)
    .output(CreatePipelineOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
