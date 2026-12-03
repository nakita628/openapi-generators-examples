import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  GlobalMgetOperationSchema,
  GlobalMgetResponseItemSchema,
  GlobalSearchTypesSourceConfigParamSchema,
  TypesFieldsSchema,
  TypesIdsSchema,
  TypesRoutingSchema,
} from '../components'

const t = initTRPC.create()

export const mgetRouter = t.router({
  getMget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          preference: Schema.optionalKey(Schema.String),
          realtime: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          refresh: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          _source: Schema.optionalKey(GlobalSearchTypesSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(TypesFieldsSchema),
          _source_includes: Schema.optionalKey(TypesFieldsSchema),
          stored_fields: TypesFieldsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          docs: Schema.optionalKey(
            Schema.Array(GlobalMgetOperationSchema).annotate({
              description:
                'The documents you want to retrieve. Required if no index is specified in the request URI.',
            }),
          ),
          ids: Schema.optionalKey(
            TypesIdsSchema.annotate({
              description:
                'The IDs of the documents you want to retrieve. Allowed when the index is specified in the request URI.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          docs: Schema.Array(GlobalMgetResponseItemSchema).annotate({
            description:
              'The response includes a docs array that contains the documents in the order specified in the request.\nThe structure of the returned documents is similar to that returned by the get API.\nIf there is a failure getting a particular document, the error is included in place of the document.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          preference: Schema.optionalKey(Schema.String),
          realtime: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          refresh: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          _source: Schema.optionalKey(GlobalSearchTypesSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(TypesFieldsSchema),
          _source_includes: Schema.optionalKey(TypesFieldsSchema),
          stored_fields: TypesFieldsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          docs: Schema.optionalKey(
            Schema.Array(GlobalMgetOperationSchema).annotate({
              description:
                'The documents you want to retrieve. Required if no index is specified in the request URI.',
            }),
          ),
          ids: Schema.optionalKey(
            TypesIdsSchema.annotate({
              description:
                'The IDs of the documents you want to retrieve. Allowed when the index is specified in the request URI.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          docs: Schema.Array(GlobalMgetResponseItemSchema).annotate({
            description:
              'The response includes a docs array that contains the documents in the order specified in the request.\nThe structure of the returned documents is similar to that returned by the get API.\nIf there is a failure getting a particular document, the error is included in place of the document.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
