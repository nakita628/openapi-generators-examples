import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CommonAcknowledgedResponseBaseSchema,
  CommonByteCountSchema,
  CommonDataStreamNameSchema,
  CommonDataStreamNamesSchema,
  CommonHumanReadableByteCountSchema,
  CommonIndicesSchema,
  CommonShardStatisticsSchema,
  CommonStringOrStringArraySchema,
  IndicesCommonDataStreamSchema,
  IndicesCommonDataStreamStatsSchema,
} from '../components'

const t = initTRPC.create()

export const dataStreamRouter = t.router({
  getDataStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data_streams: Schema.Array(IndicesCommonDataStreamSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _shards: CommonShardStatisticsSchema,
          backing_indices: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Total number of backing indexes for the selected data streams.',
          }),
          data_stream_count: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Total number of selected data streams.',
          }),
          data_streams: Schema.Array(IndicesCommonDataStreamStatsSchema).annotate({
            description: 'Contains statistics for the selected data streams.',
          }),
          total_store_size: Schema.optionalKey(CommonHumanReadableByteCountSchema),
          total_store_size_bytes: CommonByteCountSchema.annotate({
            description: 'Total size, in bytes, of all shards for the selected data streams.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: CommonDataStreamNamesSchema,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data_streams: Schema.Array(IndicesCommonDataStreamSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataStreamName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: CommonDataStreamNameSchema,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          body: Schema.Struct({}).annotate({ description: 'The data stream definition' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataStreamName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: CommonDataStreamNamesSchema,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamNameStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: CommonIndicesSchema,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _shards: CommonShardStatisticsSchema,
          backing_indices: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Total number of backing indexes for the selected data streams.',
          }),
          data_stream_count: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Total number of selected data streams.',
          }),
          data_streams: Schema.Array(IndicesCommonDataStreamStatsSchema).annotate({
            description: 'Contains statistics for the selected data streams.',
          }),
          total_store_size: Schema.optionalKey(CommonHumanReadableByteCountSchema),
          total_store_size_bytes: CommonByteCountSchema.annotate({
            description: 'Total size, in bytes, of all shards for the selected data streams.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
