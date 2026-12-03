import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CommonBatchSizeSchema,
  CommonDurationSchema,
  CommonFieldsSchema,
  CommonIndexNameSchema,
  CommonRefreshSchema,
  CommonRoutingSchema,
  CommonStringOrStringArraySchema,
  CommonWaitForActiveShardsSchema,
  CoreBulkBulkResponseSchema,
  CoreSearchSourceConfigParamSchema,
} from '../components'

const t = initTRPC.create()

export const bulkRouter = t.router({
  putBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _source: Schema.optionalKey(CoreSearchSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(CommonFieldsSchema),
          _source_includes: Schema.optionalKey(CommonFieldsSchema),
          index: Schema.optionalKey(CommonIndexNameSchema),
          pipeline: Schema.optionalKey(Schema.String),
          refresh: Schema.optionalKey(CommonRefreshSchema),
          require_alias: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          routing: Schema.optionalKey(CommonRoutingSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: "Default document type for items which don't provide one.",
            }),
          ),
          wait_for_active_shards: Schema.optionalKey(CommonWaitForActiveShardsSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CoreBulkBulkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _source: Schema.optionalKey(CoreSearchSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(CommonFieldsSchema),
          _source_includes: Schema.optionalKey(CommonFieldsSchema),
          index: Schema.optionalKey(CommonIndexNameSchema),
          pipeline: Schema.optionalKey(Schema.String),
          refresh: Schema.optionalKey(CommonRefreshSchema),
          require_alias: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          routing: Schema.optionalKey(CommonRoutingSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: "Default document type for items which don't provide one.",
            }),
          ),
          wait_for_active_shards: Schema.optionalKey(CommonWaitForActiveShardsSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CoreBulkBulkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBulkStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _source: Schema.optionalKey(CoreSearchSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(CommonFieldsSchema),
          _source_includes: Schema.optionalKey(CommonFieldsSchema),
          batch_interval: Schema.optionalKey(CommonDurationSchema),
          batch_size: Schema.optionalKey(CommonBatchSizeSchema),
          pipeline: Schema.optionalKey(Schema.String),
          refresh: Schema.optionalKey(CommonRefreshSchema),
          require_alias: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: "Default document type for items which don't provide one.",
            }),
          ),
          wait_for_active_shards: Schema.optionalKey(CommonWaitForActiveShardsSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CoreBulkBulkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulkStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _source: Schema.optionalKey(CoreSearchSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(CommonFieldsSchema),
          _source_includes: Schema.optionalKey(CommonFieldsSchema),
          batch_interval: Schema.optionalKey(CommonDurationSchema),
          batch_size: Schema.optionalKey(CommonBatchSizeSchema),
          pipeline: Schema.optionalKey(Schema.String),
          refresh: Schema.optionalKey(CommonRefreshSchema),
          require_alias: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: "Default document type for items which don't provide one.",
            }),
          ),
          wait_for_active_shards: Schema.optionalKey(CommonWaitForActiveShardsSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CoreBulkBulkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
