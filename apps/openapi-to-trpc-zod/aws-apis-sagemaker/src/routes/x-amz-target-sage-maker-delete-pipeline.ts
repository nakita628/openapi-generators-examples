import { initTRPC, TRPCError } from '@trpc/server'
import { DeletePipelineRequestSchema, DeletePipelineResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeletePipelineRouter = t.router({
  postXAmzTargetSageMakerDeletePipeline: t.procedure
    .input(DeletePipelineRequestSchema)
    .output(DeletePipelineResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
