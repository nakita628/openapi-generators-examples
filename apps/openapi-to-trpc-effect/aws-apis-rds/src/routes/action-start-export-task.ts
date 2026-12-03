import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionStartExportTaskRouter = t.router({
  getActionStartExportTask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ExportTaskIdentifier: Schema.String,
          SourceArn: Schema.String,
          S3BucketName: Schema.String,
          IamRoleArn: Schema.String,
          KmsKeyId: Schema.String,
          S3Prefix: Schema.optionalKey(Schema.String),
          ExportOnly: Schema.optionalKey(Schema.Array(StringSchema)),
          Action: Schema.Literal('StartExportTask'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartExportTask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('StartExportTask'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
