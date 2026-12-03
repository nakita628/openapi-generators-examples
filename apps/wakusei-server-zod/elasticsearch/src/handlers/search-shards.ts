import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      allow_no_indices: z.stringbool().default(false).exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      preference: z.string().exactOptional(),
      routing: TypesRoutingSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      nodes: z.record(z.string(), GlobalSearchShardsSearchShardsNodeAttributesSchema),
      shards: z.array(z.array(TypesNodeShardSchema)),
      indices: z.record(z.string(), GlobalSearchShardsShardStoreIndexSchema),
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
    z.object({
      allow_no_indices: z.stringbool().default(false).exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      preference: z.string().exactOptional(),
      routing: TypesRoutingSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      nodes: z.record(z.string(), GlobalSearchShardsSearchShardsNodeAttributesSchema),
      shards: z.array(z.array(TypesNodeShardSchema)),
      indices: z.record(z.string(), GlobalSearchShardsShardStoreIndexSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
