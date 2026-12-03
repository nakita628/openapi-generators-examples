import { os } from '@orpc/server'
import * as z from 'zod'
import {
  IndicesStatsIndicesStatsSchema,
  TypesCommonStatsFlagsSchema,
  TypesExpandWildcardsSchema,
  TypesFieldsSchema,
  TypesLevelSchema,
  TypesShardStatisticsSchema,
} from '../components'

export const getStats = os
  .route({
    method: 'GET',
    path: '/_stats',
    tags: ['indices'],
    summary: 'Get index statistics',
    description:
      "For data streams, the API retrieves statistics for the stream's backing indices.\n\nBy default, the returned statistics are index-level with `primaries` and `total` aggregations.\n`primaries` are the values for only the primary shards.\n`total` are the accumulated values for both primary and replica shards.\n\nTo get shard-level statistics, set the `level` parameter to `shards`.\n\nNOTE: When moving to another node, the shard-level statistics for a shard are cleared.\nAlthough the shard is no longer part of the node, that node retains any node-level statistics to which the shard contributed.\n\n## Required authorization\n\n* Index privileges: `monitor`\n",
  })
  .input(
    z.object({
      completion_fields: TypesFieldsSchema.exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      fielddata_fields: TypesFieldsSchema.exactOptional(),
      fields: TypesFieldsSchema.exactOptional(),
      forbid_closed_indices: z.stringbool().default(true).exactOptional(),
      groups: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ])
        .exactOptional(),
      include_auto_calibration: z.stringbool().default(false).exactOptional(),
      include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
      include_unloaded_segments: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsMetric = os
  .route({
    method: 'GET',
    path: '/_stats/{metric}',
    tags: ['indices'],
    summary: 'Get index statistics',
    description:
      "For data streams, the API retrieves statistics for the stream's backing indices.\n\nBy default, the returned statistics are index-level with `primaries` and `total` aggregations.\n`primaries` are the values for only the primary shards.\n`total` are the accumulated values for both primary and replica shards.\n\nTo get shard-level statistics, set the `level` parameter to `shards`.\n\nNOTE: When moving to another node, the shard-level statistics for a shard are cleared.\nAlthough the shard is no longer part of the node, that node retains any node-level statistics to which the shard contributed.\n\n## Required authorization\n\n* Index privileges: `monitor`\n",
  })
  .input(
    z.object({
      metric: TypesCommonStatsFlagsSchema,
      completion_fields: TypesFieldsSchema.exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      fielddata_fields: TypesFieldsSchema.exactOptional(),
      fields: TypesFieldsSchema.exactOptional(),
      forbid_closed_indices: z.stringbool().default(true).exactOptional(),
      groups: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ])
        .exactOptional(),
      include_auto_calibration: z.stringbool().default(false).exactOptional(),
      include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
      include_unloaded_segments: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
