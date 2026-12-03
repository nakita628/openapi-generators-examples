import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  GlobalMtermvectorsOperationSchema,
  GlobalMtermvectorsTermVectorsResultSchema,
  TypesFieldsSchema,
  TypesIdSchema,
  TypesRoutingSchema,
  TypesVersionNumberSchema,
  TypesVersionTypeSchema,
} from '../components'

const t = initTRPC.create()

export const mtermvectorsRouter = t.router({
  getMtermvectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(Schema.Array(TypesIdSchema)),
          fields: Schema.optionalKey(TypesFieldsSchema),
          field_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          offsets: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          payloads: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          positions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          preference: Schema.optionalKey(Schema.String),
          realtime: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          term_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          version: Schema.optionalKey(TypesVersionNumberSchema),
          version_type: Schema.optionalKey(TypesVersionTypeSchema),
          docs: Schema.optionalKey(
            Schema.Array(GlobalMtermvectorsOperationSchema).annotate({
              description: 'An array of existing or artificial documents.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ docs: Schema.Array(GlobalMtermvectorsTermVectorsResultSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMtermvectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(Schema.Array(TypesIdSchema)),
          fields: Schema.optionalKey(TypesFieldsSchema),
          field_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          offsets: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          payloads: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          positions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          preference: Schema.optionalKey(Schema.String),
          realtime: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          term_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          version: Schema.optionalKey(TypesVersionNumberSchema),
          version_type: Schema.optionalKey(TypesVersionTypeSchema),
          docs: Schema.optionalKey(
            Schema.Array(GlobalMtermvectorsOperationSchema).annotate({
              description: 'An array of existing or artificial documents.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ docs: Schema.Array(GlobalMtermvectorsTermVectorsResultSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
