import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'completion_fields?': TypesFieldsSchema,
      'expand_wildcards?': TypesExpandWildcardsSchema,
      'fielddata_fields?': TypesFieldsSchema,
      'fields?': TypesFieldsSchema,
      'forbid_closed_indices?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'groups?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'include_auto_calibration?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'include_segment_file_sizes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'include_unloaded_segments?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'level?': TypesLevelSchema,
    }),
  )
  .output(
    type({
      'indices?': type({ '[string]': IndicesStatsIndicesStatsSchema }),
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
    type({
      metric: TypesCommonStatsFlagsSchema,
      'completion_fields?': TypesFieldsSchema,
      'expand_wildcards?': TypesExpandWildcardsSchema,
      'fielddata_fields?': TypesFieldsSchema,
      'fields?': TypesFieldsSchema,
      'forbid_closed_indices?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'groups?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'include_auto_calibration?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'include_segment_file_sizes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'include_unloaded_segments?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'level?': TypesLevelSchema,
    }),
  )
  .output(
    type({
      'indices?': type({ '[string]': IndicesStatsIndicesStatsSchema }),
      _shards: TypesShardStatisticsSchema,
      _all: IndicesStatsIndicesStatsSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
