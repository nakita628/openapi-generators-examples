import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CommonFieldsSchema,
  CommonIdsSchema,
  CommonRefreshSchema,
  CommonStringOrStringArraySchema,
  CoreMgetOperationSchema,
  CoreMgetResponseItemSchema,
  CoreSearchSourceConfigParamSchema,
} from '../components'

const t = initTRPC.create()

export const mgetRouter = t.router({
  getMget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _source: Schema.optionalKey(CoreSearchSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(CommonFieldsSchema),
          _source_includes: Schema.optionalKey(CommonFieldsSchema),
          preference: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('random'))),
          realtime: Schema.optionalKey(Schema.Boolean),
          refresh: Schema.optionalKey(CommonRefreshSchema),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          stored_fields: Schema.optionalKey(CommonFieldsSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          docs: Schema.optionalKey(
            Schema.Array(CoreMgetOperationSchema).annotate({
              description:
                'The documents you want to retrieve. Required if no index is specified in the request URI.',
            }),
          ),
          ids: Schema.optionalKey(CommonIdsSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ docs: Schema.Array(CoreMgetResponseItemSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _source: Schema.optionalKey(CoreSearchSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(CommonFieldsSchema),
          _source_includes: Schema.optionalKey(CommonFieldsSchema),
          preference: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('random'))),
          realtime: Schema.optionalKey(Schema.Boolean),
          refresh: Schema.optionalKey(CommonRefreshSchema),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          stored_fields: Schema.optionalKey(CommonFieldsSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          docs: Schema.optionalKey(
            Schema.Array(CoreMgetOperationSchema).annotate({
              description:
                'The documents you want to retrieve. Required if no index is specified in the request URI.',
            }),
          ),
          ids: Schema.optionalKey(CommonIdsSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ docs: Schema.Array(CoreMgetResponseItemSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
