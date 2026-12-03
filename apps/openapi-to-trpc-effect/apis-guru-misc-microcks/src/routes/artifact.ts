import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const artifactRouter = t.router({
  postArtifactUpload: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ mainArtifact: Schema.Boolean })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
