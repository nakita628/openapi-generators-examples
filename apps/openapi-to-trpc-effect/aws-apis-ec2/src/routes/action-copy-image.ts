import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionCopyImageRouter = t.router({
  getActionCopyImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClientToken: Schema.optionalKey(Schema.String),
          Description: Schema.optionalKey(Schema.String),
          Encrypted: Schema.optionalKey(Schema.Boolean),
          KmsKeyId: Schema.optionalKey(Schema.String),
          Name: Schema.String,
          SourceImageId: Schema.String,
          SourceRegion: Schema.String,
          DestinationOutpostArn: Schema.optionalKey(Schema.String),
          DryRun: Schema.optionalKey(Schema.Boolean),
          CopyImageTags: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('CopyImage'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCopyImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CopyImage'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
