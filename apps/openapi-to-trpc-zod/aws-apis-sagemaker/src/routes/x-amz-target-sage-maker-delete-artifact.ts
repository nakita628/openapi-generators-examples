import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteArtifactRequestSchema, DeleteArtifactResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteArtifactRouter = t.router({
  postXAmzTargetSageMakerDeleteArtifact: t.procedure
    .input(DeleteArtifactRequestSchema)
    .output(DeleteArtifactResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
