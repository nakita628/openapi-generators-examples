import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionCopyFpgaImageRouter = t.router({
  getActionCopyFpgaImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DryRun: Schema.optionalKey(Schema.Boolean),
          SourceFpgaImageId: Schema.String,
          Description: Schema.optionalKey(Schema.String),
          Name: Schema.optionalKey(Schema.String),
          SourceRegion: Schema.String,
          ClientToken: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('CopyFpgaImage'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCopyFpgaImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CopyFpgaImage'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
