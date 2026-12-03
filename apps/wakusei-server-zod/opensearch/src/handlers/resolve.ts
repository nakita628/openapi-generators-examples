import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommonExpandWildcardsSchema,
  CommonNamesSchema,
  CommonStringOrStringArraySchema,
  IndicesResolveIndexResolveIndexAliasItemSchema,
  IndicesResolveIndexResolveIndexDataStreamsItemSchema,
  IndicesResolveIndexResolveIndexItemSchema,
} from '../components'

export const getResolveIndexName = os
  .route({
    method: 'GET',
    path: '/_resolve/index/{name}',
    description: 'Returns information about any matching indexes, aliases, and data streams.',
  })
  .input(
    z.object({
      name: CommonNamesSchema,
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      indices: z.array(IndicesResolveIndexResolveIndexItemSchema),
      aliases: z.array(IndicesResolveIndexResolveIndexAliasItemSchema),
      data_streams: z.array(IndicesResolveIndexResolveIndexDataStreamsItemSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
