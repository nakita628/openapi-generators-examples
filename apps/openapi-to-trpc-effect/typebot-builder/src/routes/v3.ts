import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const v3Router = t.router({
  postV3GenerateUploadUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String,
          blockId: Schema.String,
          fileName: Schema.String,
          fileType: Schema.optionalKey(Schema.String),
          fileSize: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          presignedUrl: Schema.String,
          formData: Schema.Record(Schema.String, Schema.String),
          fileType: Schema.optionalKey(Schema.String),
          maxFileSize: Schema.optionalKey(Schema.Number),
          fileUrl: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
