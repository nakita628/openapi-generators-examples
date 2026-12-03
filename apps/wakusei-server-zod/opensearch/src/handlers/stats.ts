import { os } from '@orpc/server'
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

export const getStats = os
  .route({
    method: 'GET',
    path: '/_stats',
    description: 'Provides statistics on operations happening in an index.',
  })
  .input(
    z.object({
      completion_fields: CommonFieldsSchema.exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      fielddata_fields: CommonFieldsSchema.exactOptional(),
      fields: CommonFieldsSchema.exactOptional(),
      forbid_closed_indices: z.stringbool().default(true).exactOptional(),
      groups: CommonStringOrStringArraySchema.exactOptional(),
      include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
      include_unloaded_segments: z.stringbool().default(false).exactOptional(),
      level: CommonLevelSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsMetric = os
  .route({
    method: 'GET',
    path: '/_stats/{metric}',
    description: 'Provides statistics on operations happening in an index.',
  })
  .input(
    z.object({
      metric: z.union([
        IndicesStatsMetricSchema,
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(IndicesStatsMetricSchema),
        ),
      ]),
      completion_fields: CommonFieldsSchema.exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      fielddata_fields: CommonFieldsSchema.exactOptional(),
      fields: CommonFieldsSchema.exactOptional(),
      forbid_closed_indices: z.stringbool().default(true).exactOptional(),
      groups: CommonStringOrStringArraySchema.exactOptional(),
      include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
      include_unloaded_segments: z.stringbool().default(false).exactOptional(),
      level: CommonLevelSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
