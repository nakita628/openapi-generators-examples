import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  IndicesGetAliasTypesIndexAliasesSchema,
  TypesDurationSchema,
  TypesExpandWildcardsSchema,
  TypesNamesSchema,
} from '../components'

export const getAliasName = os
  .route({
    method: 'GET',
    path: '/_alias/{name}',
    tags: ['indices'],
    summary: 'Get aliases',
    description:
      'Retrieves information for one or more data stream or index aliases.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n',
  })
  .input(
    v.object({
      name: TypesNamesSchema,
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
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'all')),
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
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(v.record(v.string(), IndicesGetAliasTypesIndexAliasesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlias = os
  .route({
    method: 'GET',
    path: '/_alias',
    tags: ['indices'],
    summary: 'Get aliases',
    description:
      'Retrieves information for one or more data stream or index aliases.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n',
  })
  .input(
    v.object({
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
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'all')),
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
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(v.record(v.string(), IndicesGetAliasTypesIndexAliasesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
