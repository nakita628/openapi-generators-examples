import { initTRPC, TRPCError } from '@trpc/server'
import { CreateArtifactRequestSchema, CreateArtifactResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateArtifactRouter = t.router({
  postXAmzTargetSageMakerCreateArtifact: t.procedure
    .input(CreateArtifactRequestSchema)
    .output(CreateArtifactResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
