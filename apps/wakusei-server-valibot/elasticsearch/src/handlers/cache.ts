import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      index: v.optional(TypesIndicesSchema),
      allow_no_indices: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      fielddata: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      fields: v.optional(TypesFieldsSchema),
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
      query: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      request: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(TypesShardsOperationResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
