import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommonExpandWildcardsSchema,
  CommonNodeAttributesSchema,
  CommonNodeShardSchema,
  CommonSlicedScrollSchema,
  CommonStringOrStringArraySchema,
  CoreSearchShardsShardStoreIndexSchema,
} from '../components'

export const getSearchShards = os
  .route({
    method: 'GET',
    path: '/_search_shards',
    description:
      'Returns information about the indexes and shards that a search request would be executed against.',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      preference: z.string().default('random').exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      slice: CommonSlicedScrollSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      nodes: z.record(z.string(), CommonNodeAttributesSchema),
      shards: z.array(z.array(CommonNodeShardSchema)),
      indices: z.record(z.string(), CoreSearchShardsShardStoreIndexSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSearchShards = os
  .route({
    method: 'POST',
    path: '/_search_shards',
    description:
      'Returns information about the indexes and shards that a search request would be executed against.',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      preference: z.string().default('random').exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      slice: CommonSlicedScrollSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      nodes: z.record(z.string(), CommonNodeAttributesSchema),
      shards: z.array(z.array(CommonNodeShardSchema)),
      indices: z.record(z.string(), CoreSearchShardsShardStoreIndexSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
