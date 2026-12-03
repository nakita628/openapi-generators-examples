import { os } from '@orpc/server'
import * as z from 'zod'
import {
  IndicesShardStoresIndicesShardStoresSchema,
  IndicesShardStoresShardStoreStatusSchema,
  TypesExpandWildcardsSchema,
} from '../components'

export const getShardStores = os
  .route({
    method: 'GET',
    path: '/_shard_stores',
    tags: ['indices'],
    summary: 'Get index shard stores',
    description:
      "Get store information about replica shards in one or more indices.\nFor data streams, the API retrieves store information for the stream's backing indices.\n\nThe index shard stores API returns the following information:\n\n* The node on which each replica shard exists.\n* The allocation ID for each replica shard.\n* A unique ID for each replica shard.\n* Any errors encountered while opening the shard index or from an earlier failure.\n\nBy default, the API returns store information only for primary shards that are unassigned or have one or more unassigned replica shards.\n\n## Required authorization\n\n* Index privileges: `monitor`\n",
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      status: z
        .union([
          IndicesShardStoresShardStoreStatusSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(IndicesShardStoresShardStoreStatusSchema),
          ),
        ])
        .exactOptional(),
    }),
  )
  .output(z.object({ indices: z.record(z.string(), IndicesShardStoresIndicesShardStoresSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
