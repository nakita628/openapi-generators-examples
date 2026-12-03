import { initTRPC, TRPCError } from '@trpc/server'
import { CreatePipelineRequestSchema, CreatePipelineResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreatePipelineRouter = t.router({
  postXAmzTargetSageMakerCreatePipeline: t.procedure
    .input(CreatePipelineRequestSchema)
    .output(CreatePipelineResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
