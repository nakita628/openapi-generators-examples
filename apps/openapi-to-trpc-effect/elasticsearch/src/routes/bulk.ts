import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  GlobalBulkOperationContainerSchema,
  GlobalBulkResponseItemSchema,
  GlobalBulkUpdateActionSchema,
  GlobalSearchTypesSourceConfigParamSchema,
  TypesDurationSchema,
  TypesFieldsSchema,
  TypesRefreshSchema,
  TypesRoutingSchema,
  TypesWaitForActiveShardsSchema,
} from '../components'

const t = initTRPC.create()

export const bulkRouter = t.router({
  putBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_source_on_error: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          list_executed_pipelines: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          pipeline: Schema.optionalKey(Schema.String),
          refresh: TypesRefreshSchema.pipe(Schema.withDecodingDefault(Effect.succeed('false'))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          _source: Schema.optionalKey(GlobalSearchTypesSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(TypesFieldsSchema),
          _source_includes: Schema.optionalKey(TypesFieldsSchema),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('1m'))),
          wait_for_active_shards: TypesWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ),
          require_alias: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          require_data_stream: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          body: Schema.Array(
            Schema.Union([
              GlobalBulkOperationContainerSchema,
              GlobalBulkUpdateActionSchema,
              Schema.Struct({}),
            ]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          errors: Schema.Boolean.annotate({
            description:
              'If `true`, one or more of the operations in the bulk request did not complete successfully.',
          }),
          items: Schema.Array(Schema.Record(Schema.String, GlobalBulkResponseItemSchema)).annotate({
            description:
              'The result of each operation in the bulk request, in the order they were submitted.',
          }),
          took: Schema.Number.annotate({
            description:
              'The length of time, in milliseconds, it took to process the bulk request.',
          }),
          ingest_took: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_source_on_error: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          list_executed_pipelines: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          pipeline: Schema.optionalKey(Schema.String),
          refresh: TypesRefreshSchema.pipe(Schema.withDecodingDefault(Effect.succeed('false'))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          _source: Schema.optionalKey(GlobalSearchTypesSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(TypesFieldsSchema),
          _source_includes: Schema.optionalKey(TypesFieldsSchema),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('1m'))),
          wait_for_active_shards: TypesWaitForActiveShardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ),
          require_alias: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          require_data_stream: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          body: Schema.Array(
            Schema.Union([
              GlobalBulkOperationContainerSchema,
              GlobalBulkUpdateActionSchema,
              Schema.Struct({}),
            ]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          errors: Schema.Boolean.annotate({
            description:
              'If `true`, one or more of the operations in the bulk request did not complete successfully.',
          }),
          items: Schema.Array(Schema.Record(Schema.String, GlobalBulkResponseItemSchema)).annotate({
            description:
              'The result of each operation in the bulk request, in the order they were submitted.',
          }),
          took: Schema.Number.annotate({
            description:
              'The length of time, in milliseconds, it took to process the bulk request.',
          }),
          ingest_took: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
