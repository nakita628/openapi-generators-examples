import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GlobalSearchShardsSearchShardsNodeAttributesSchema,
  GlobalSearchShardsShardStoreIndexSchema,
  TypesDurationSchema,
  TypesExpandWildcardsSchema,
  TypesNodeShardSchema,
  TypesRoutingSchema,
} from '../components'

export const getSearchShards = os
  .route({
    method: 'GET',
    path: '/_search_shards',
    tags: ['search'],
    summary: 'Get the search shards',
    description:
      'Get the indices and shards that a search request would be run against.\nThis information can be useful for working out issues or planning optimizations with routing and shard preferences.\nWhen filtered aliases are used, the filter is returned as part of the `indices` section.\n\nIf the Elasticsearch security features are enabled, you must have the `view_index_metadata` or `manage` index privilege for the target data stream, index, or alias.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n',
  })
  .input(
    type({
      'allow_no_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand_wildcards?': TypesExpandWildcardsSchema,
      'ignore_unavailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'master_timeout?': TypesDurationSchema,
      'preference?': type('string'),
      'routing?': TypesRoutingSchema,
    }),
  )
  .output(
    type({
      nodes: type({ '[string]': GlobalSearchShardsSearchShardsNodeAttributesSchema }),
      shards: type(type(TypesNodeShardSchema).array()).array(),
      indices: type({ '[string]': GlobalSearchShardsShardStoreIndexSchema }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSearchShards = os
  .route({
    method: 'POST',
    path: '/_search_shards',
    tags: ['search'],
    summary: 'Get the search shards',
    description:
      'Get the indices and shards that a search request would be run against.\nThis information can be useful for working out issues or planning optimizations with routing and shard preferences.\nWhen filtered aliases are used, the filter is returned as part of the `indices` section.\n\nIf the Elasticsearch security features are enabled, you must have the `view_index_metadata` or `manage` index privilege for the target data stream, index, or alias.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n',
  })
  .input(
    type({
      'allow_no_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand_wildcards?': TypesExpandWildcardsSchema,
      'ignore_unavailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'master_timeout?': TypesDurationSchema,
      'preference?': type('string'),
      'routing?': TypesRoutingSchema,
    }),
  )
  .output(
    type({
      nodes: type({ '[string]': GlobalSearchShardsSearchShardsNodeAttributesSchema }),
      shards: type(type(TypesNodeShardSchema).array()).array(),
      indices: type({ '[string]': GlobalSearchShardsShardStoreIndexSchema }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
