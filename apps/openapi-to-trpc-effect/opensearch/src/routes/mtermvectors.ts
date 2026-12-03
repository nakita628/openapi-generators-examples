import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CommonFieldsSchema,
  CommonIdSchema,
  CommonStringOrStringArraySchema,
  CommonVersionNumberSchema,
  CommonVersionTypeSchema,
  CoreMtermvectorsOperationSchema,
  CoreMtermvectorsTermVectorsResultSchema,
} from '../components'

const t = initTRPC.create()

export const mtermvectorsRouter = t.router({
  getMtermvectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          fields: Schema.optionalKey(CommonFieldsSchema),
          ids: Schema.optionalKey(Schema.Array(CommonIdSchema)),
          offsets: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          payloads: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          positions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          preference: Schema.optionalKey(Schema.String),
          realtime: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          term_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          version: Schema.optionalKey(CommonVersionNumberSchema),
          version_type: Schema.optionalKey(CommonVersionTypeSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          docs: Schema.optionalKey(
            Schema.Array(CoreMtermvectorsOperationSchema).annotate({
              description: 'Array of existing or artificial documents.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ docs: Schema.Array(CoreMtermvectorsTermVectorsResultSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMtermvectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          fields: Schema.optionalKey(CommonFieldsSchema),
          ids: Schema.optionalKey(Schema.Array(CommonIdSchema)),
          offsets: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          payloads: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          positions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          preference: Schema.optionalKey(Schema.String),
          realtime: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          term_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          version: Schema.optionalKey(CommonVersionNumberSchema),
          version_type: Schema.optionalKey(CommonVersionTypeSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          docs: Schema.optionalKey(
            Schema.Array(CoreMtermvectorsOperationSchema).annotate({
              description: 'Array of existing or artificial documents.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ docs: Schema.Array(CoreMtermvectorsTermVectorsResultSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
