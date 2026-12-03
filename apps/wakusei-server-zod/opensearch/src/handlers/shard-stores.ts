import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommonExpandWildcardsSchema,
  CommonStringOrStringArraySchema,
  IndicesShardStoresIndicesShardStoresSchema,
  IndicesShardStoresShardStoreStatusSchema,
} from '../components'

export const getShardStores = os
  .route({
    method: 'GET',
    path: '/_shard_stores',
    description: 'Provides store information for shard copies of indexes.',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().default(false).exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.default('open').exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      status: z
        .union([
          IndicesShardStoresShardStoreStatusSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(IndicesShardStoresShardStoreStatusSchema),
          ),
        ])
        .default(['yellow', 'red'])
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.object({ indices: z.record(z.string(), IndicesShardStoresIndicesShardStoresSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
