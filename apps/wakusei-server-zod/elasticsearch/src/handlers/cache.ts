import { os } from '@orpc/server'
import * as z from 'zod'
import {
  TypesExpandWildcardsSchema,
  TypesFieldsSchema,
  TypesIndicesSchema,
  TypesShardsOperationResponseBaseSchema,
} from '../components'

export const postCacheClear = os
  .route({
    method: 'POST',
    path: '/_cache/clear',
    tags: ['indices'],
    summary: 'Clear the cache',
    description:
      "Clear the cache of one or more indices.\nFor data streams, the API clears the caches of the stream's backing indices.\n\nBy default, the clear cache API clears all caches.\nTo clear only specific caches, use the `fielddata`, `query`, or `request` parameters.\nTo clear the cache only of specific fields, use the `fields` parameter.\n\n## Required authorization\n\n* Index privileges: `manage`\n",
  })
  .input(
    z.object({
      index: TypesIndicesSchema.exactOptional(),
      allow_no_indices: z.stringbool().default(true).exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      fielddata: z.stringbool().exactOptional(),
      fields: TypesFieldsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      query: z.stringbool().exactOptional(),
      request: z.stringbool().exactOptional(),
    }),
  )
  .output(TypesShardsOperationResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
