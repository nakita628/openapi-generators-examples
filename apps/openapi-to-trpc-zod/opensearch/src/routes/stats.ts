import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        completion_fields: CommonFieldsSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        fielddata_fields: CommonFieldsSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        forbid_closed_indices: z.boolean().default(true).exactOptional(),
        groups: CommonStringOrStringArraySchema.exactOptional(),
        include_segment_file_sizes: z.boolean().default(false).exactOptional(),
        include_unloaded_segments: z.boolean().default(false).exactOptional(),
        level: CommonLevelSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        _shards: CommonShardStatisticsSchema,
        _all: IndicesStatsAllIndicesStatsSchema,
        indices: z.record(z.string(), IndicesStatsIndicesStatsSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsMetric: t.procedure
    .input(
      z.object({
        metric: z.xor([IndicesStatsMetricSchema, z.array(IndicesStatsMetricSchema)]),
        completion_fields: CommonFieldsSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        fielddata_fields: CommonFieldsSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        forbid_closed_indices: z.boolean().default(true).exactOptional(),
        groups: CommonStringOrStringArraySchema.exactOptional(),
        include_segment_file_sizes: z.boolean().default(false).exactOptional(),
        include_unloaded_segments: z.boolean().default(false).exactOptional(),
        level: CommonLevelSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        _shards: CommonShardStatisticsSchema,
        _all: IndicesStatsAllIndicesStatsSchema,
        indices: z.record(z.string(), IndicesStatsIndicesStatsSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
