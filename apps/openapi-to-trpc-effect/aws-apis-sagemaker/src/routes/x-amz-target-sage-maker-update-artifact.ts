import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateArtifactRequestSchema, UpdateArtifactResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateArtifactRouter = t.router({
  postXAmzTargetSageMakerUpdateArtifact: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateArtifactRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateArtifactResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
