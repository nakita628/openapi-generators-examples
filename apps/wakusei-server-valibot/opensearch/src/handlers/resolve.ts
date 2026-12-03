import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      name: CommonNamesSchema,
      expand_wildcards: v.optional(CommonExpandWildcardsSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(
    v.object({
      indices: v.array(IndicesResolveIndexResolveIndexItemSchema),
      aliases: v.array(IndicesResolveIndexResolveIndexAliasItemSchema),
      data_streams: v.array(IndicesResolveIndexResolveIndexDataStreamsItemSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
