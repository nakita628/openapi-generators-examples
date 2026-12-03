import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      allow_no_indices: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      ignore_unavailable: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      status: v.optional(
        v.union([
          IndicesShardStoresShardStoreStatusSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(IndicesShardStoresShardStoreStatusSchema),
          ),
        ]),
      ),
    }),
  )
  .output(v.object({ indices: v.record(v.string(), IndicesShardStoresIndicesShardStoresSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
