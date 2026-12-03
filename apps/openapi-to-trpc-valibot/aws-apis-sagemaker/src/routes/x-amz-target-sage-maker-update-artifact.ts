import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateArtifactRequestSchema, UpdateArtifactResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateArtifactRouter = t.router({
  postXAmzTargetSageMakerUpdateArtifact: t.procedure
    .input(UpdateArtifactRequestSchema)
    .output(UpdateArtifactResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
