import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  IndicesStatsIndicesStatsSchema,
  TypesCommonStatsFlagsSchema,
  TypesExpandWildcardsSchema,
  TypesFieldsSchema,
  TypesLevelSchema,
  TypesShardStatisticsSchema,
} from '../components'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          completion_fields: Schema.optionalKey(TypesFieldsSchema),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          fielddata_fields: Schema.optionalKey(TypesFieldsSchema),
          fields: Schema.optionalKey(TypesFieldsSchema),
          forbid_closed_indices: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          groups: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          include_auto_calibration: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_segment_file_sizes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_unloaded_segments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          level: TypesLevelSchema.pipe(Schema.withDecodingDefault(Effect.succeed('indices'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indices: Schema.optionalKey(Schema.Record(Schema.String, IndicesStatsIndicesStatsSchema)),
          _shards: TypesShardStatisticsSchema,
          _all: IndicesStatsIndicesStatsSchema,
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
          metric: TypesCommonStatsFlagsSchema,
          completion_fields: Schema.optionalKey(TypesFieldsSchema),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          fielddata_fields: Schema.optionalKey(TypesFieldsSchema),
          fields: Schema.optionalKey(TypesFieldsSchema),
          forbid_closed_indices: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          groups: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          include_auto_calibration: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_segment_file_sizes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_unloaded_segments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          level: TypesLevelSchema.pipe(Schema.withDecodingDefault(Effect.succeed('indices'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indices: Schema.optionalKey(Schema.Record(Schema.String, IndicesStatsIndicesStatsSchema)),
          _shards: TypesShardStatisticsSchema,
          _all: IndicesStatsIndicesStatsSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
