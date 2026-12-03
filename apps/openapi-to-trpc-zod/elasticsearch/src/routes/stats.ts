import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        completion_fields: TypesFieldsSchema.exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        fielddata_fields: TypesFieldsSchema.exactOptional(),
        fields: TypesFieldsSchema.exactOptional(),
        forbid_closed_indices: z.boolean().default(true).exactOptional(),
        groups: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        include_auto_calibration: z.boolean().default(false).exactOptional(),
        include_segment_file_sizes: z.boolean().default(false).exactOptional(),
        include_unloaded_segments: z.boolean().default(false).exactOptional(),
        level: TypesLevelSchema.default('indices').exactOptional(),
      }),
    )
    .output(
      z.object({
        indices: z.record(z.string(), IndicesStatsIndicesStatsSchema).exactOptional(),
        _shards: TypesShardStatisticsSchema,
        _all: IndicesStatsIndicesStatsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsMetric: t.procedure
    .input(
      z.object({
        metric: TypesCommonStatsFlagsSchema,
        completion_fields: TypesFieldsSchema.exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        fielddata_fields: TypesFieldsSchema.exactOptional(),
        fields: TypesFieldsSchema.exactOptional(),
        forbid_closed_indices: z.boolean().default(true).exactOptional(),
        groups: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        include_auto_calibration: z.boolean().default(false).exactOptional(),
        include_segment_file_sizes: z.boolean().default(false).exactOptional(),
        include_unloaded_segments: z.boolean().default(false).exactOptional(),
        level: TypesLevelSchema.default('indices').exactOptional(),
      }),
    )
    .output(
      z.object({
        indices: z.record(z.string(), IndicesStatsIndicesStatsSchema).exactOptional(),
        _shards: TypesShardStatisticsSchema,
        _all: IndicesStatsIndicesStatsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
