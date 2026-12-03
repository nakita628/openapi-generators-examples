import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      completion_fields: v.optional(TypesFieldsSchema),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      fielddata_fields: v.optional(TypesFieldsSchema),
      fields: v.optional(TypesFieldsSchema),
      forbid_closed_indices: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      groups: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      include_auto_calibration: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_segment_file_sizes: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_unloaded_segments: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      level: v.optional(v.optional(TypesLevelSchema, 'indices')),
    }),
  )
  .output(
    v.object({
      indices: v.optional(v.record(v.string(), IndicesStatsIndicesStatsSchema)),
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
    v.object({
      metric: TypesCommonStatsFlagsSchema,
      completion_fields: v.optional(TypesFieldsSchema),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      fielddata_fields: v.optional(TypesFieldsSchema),
      fields: v.optional(TypesFieldsSchema),
      forbid_closed_indices: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      groups: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      include_auto_calibration: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_segment_file_sizes: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_unloaded_segments: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      level: v.optional(v.optional(TypesLevelSchema, 'indices')),
    }),
  )
  .output(
    v.object({
      indices: v.optional(v.record(v.string(), IndicesStatsIndicesStatsSchema)),
      _shards: TypesShardStatisticsSchema,
      _all: IndicesStatsIndicesStatsSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
