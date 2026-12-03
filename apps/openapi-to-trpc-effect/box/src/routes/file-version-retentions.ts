import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import { FileVersionRetentionSchema, FileVersionRetentionsSchema } from '../components'

const t = initTRPC.create()

export const fileVersionRetentionsRouter = t.router({
  getFileVersionRetentions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.optionalKey(Schema.String),
          file_version_id: Schema.optionalKey(Schema.String),
          policy_id: Schema.optionalKey(Schema.String),
          disposition_action: Schema.optionalKey(
            Schema.Literals(['permanently_delete', 'remove_retention']),
          ),
          disposition_before: Schema.optionalKey(Schema.String),
          disposition_after: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
          marker: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileVersionRetentionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileVersionRetentionsFileVersionRetentionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ file_version_retention_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(FileVersionRetentionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
