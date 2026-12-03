import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CommonExpandWildcardsSchema,
  CommonFieldsSchema,
  CommonLevelSchema,
  CommonShardStatisticsSchema,
  CommonStringOrStringArraySchema,
  IndicesStatsAllIndicesStatsSchema,
  IndicesStatsIndicesStatsSchema,
  IndicesStatsMetricSchema,
} from '../components'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          completion_fields: Schema.optionalKey(CommonFieldsSchema),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          fielddata_fields: Schema.optionalKey(CommonFieldsSchema),
          fields: Schema.optionalKey(CommonFieldsSchema),
          forbid_closed_indices: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          groups: Schema.optionalKey(CommonStringOrStringArraySchema),
          include_segment_file_sizes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_unloaded_segments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          level: Schema.optionalKey(CommonLevelSchema),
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
          _all: IndicesStatsAllIndicesStatsSchema,
          indices: Schema.optionalKey(Schema.Record(Schema.String, IndicesStatsIndicesStatsSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsMetric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metric: Schema.Union([IndicesStatsMetricSchema, Schema.Array(IndicesStatsMetricSchema)]),
          completion_fields: Schema.optionalKey(CommonFieldsSchema),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          fielddata_fields: Schema.optionalKey(CommonFieldsSchema),
          fields: Schema.optionalKey(CommonFieldsSchema),
          forbid_closed_indices: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          groups: Schema.optionalKey(CommonStringOrStringArraySchema),
          include_segment_file_sizes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_unloaded_segments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          level: Schema.optionalKey(CommonLevelSchema),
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
          _all: IndicesStatsAllIndicesStatsSchema,
          indices: Schema.optionalKey(Schema.Record(Schema.String, IndicesStatsIndicesStatsSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
