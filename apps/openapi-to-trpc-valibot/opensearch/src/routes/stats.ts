import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        completion_fields: v.optional(CommonFieldsSchema),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        fielddata_fields: v.optional(CommonFieldsSchema),
        fields: v.optional(CommonFieldsSchema),
        forbid_closed_indices: v.optional(v.boolean(), true),
        groups: v.optional(CommonStringOrStringArraySchema),
        include_segment_file_sizes: v.optional(v.boolean(), false),
        include_unloaded_segments: v.optional(v.boolean(), false),
        level: v.optional(CommonLevelSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.object({
        _shards: CommonShardStatisticsSchema,
        _all: IndicesStatsAllIndicesStatsSchema,
        indices: v.optional(v.record(v.string(), IndicesStatsIndicesStatsSchema)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsMetric: t.procedure
    .input(
      v.object({
        metric: v.union([IndicesStatsMetricSchema, v.array(IndicesStatsMetricSchema)]),
        completion_fields: v.optional(CommonFieldsSchema),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        fielddata_fields: v.optional(CommonFieldsSchema),
        fields: v.optional(CommonFieldsSchema),
        forbid_closed_indices: v.optional(v.boolean(), true),
        groups: v.optional(CommonStringOrStringArraySchema),
        include_segment_file_sizes: v.optional(v.boolean(), false),
        include_unloaded_segments: v.optional(v.boolean(), false),
        level: v.optional(CommonLevelSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.object({
        _shards: CommonShardStatisticsSchema,
        _all: IndicesStatsAllIndicesStatsSchema,
        indices: v.optional(v.record(v.string(), IndicesStatsIndicesStatsSchema)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
