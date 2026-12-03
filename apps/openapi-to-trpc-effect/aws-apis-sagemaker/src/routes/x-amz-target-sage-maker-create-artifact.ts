import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateArtifactRequestSchema, CreateArtifactResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateArtifactRouter = t.router({
  postXAmzTargetSageMakerCreateArtifact: t.procedure
    .input(Schema.toStandardSchemaV1(CreateArtifactRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateArtifactResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
