import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        completion_fields: v.optional(TypesFieldsSchema),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        fielddata_fields: v.optional(TypesFieldsSchema),
        fields: v.optional(TypesFieldsSchema),
        forbid_closed_indices: v.optional(v.boolean(), true),
        groups: v.optional(v.union([v.string(), v.array(v.string())])),
        include_auto_calibration: v.optional(v.boolean(), false),
        include_segment_file_sizes: v.optional(v.boolean(), false),
        include_unloaded_segments: v.optional(v.boolean(), false),
        level: v.optional(TypesLevelSchema, 'indices'),
      }),
    )
    .output(
      v.object({
        indices: v.optional(v.record(v.string(), IndicesStatsIndicesStatsSchema)),
        _shards: TypesShardStatisticsSchema,
        _all: IndicesStatsIndicesStatsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsMetric: t.procedure
    .input(
      v.object({
        metric: TypesCommonStatsFlagsSchema,
        completion_fields: v.optional(TypesFieldsSchema),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        fielddata_fields: v.optional(TypesFieldsSchema),
        fields: v.optional(TypesFieldsSchema),
        forbid_closed_indices: v.optional(v.boolean(), true),
        groups: v.optional(v.union([v.string(), v.array(v.string())])),
        include_auto_calibration: v.optional(v.boolean(), false),
        include_segment_file_sizes: v.optional(v.boolean(), false),
        include_unloaded_segments: v.optional(v.boolean(), false),
        level: v.optional(TypesLevelSchema, 'indices'),
      }),
    )
    .output(
      v.object({
        indices: v.optional(v.record(v.string(), IndicesStatsIndicesStatsSchema)),
        _shards: TypesShardStatisticsSchema,
        _all: IndicesStatsIndicesStatsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
