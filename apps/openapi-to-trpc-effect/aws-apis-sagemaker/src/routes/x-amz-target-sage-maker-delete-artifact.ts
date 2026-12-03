import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteArtifactRequestSchema, DeleteArtifactResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteArtifactRouter = t.router({
  postXAmzTargetSageMakerDeleteArtifact: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteArtifactRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteArtifactResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
