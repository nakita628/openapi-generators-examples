import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      name: TypesNamesSchema,
      'allow_no_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand_wildcards?': TypesExpandWildcardsSchema,
      'ignore_unavailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'master_timeout?': TypesDurationSchema,
    }),
  )
  .output(type({ '[string]': IndicesGetAliasTypesIndexAliasesSchema }))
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
    type({
      'allow_no_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand_wildcards?': TypesExpandWildcardsSchema,
      'ignore_unavailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'master_timeout?': TypesDurationSchema,
    }),
  )
  .output(type({ '[string]': IndicesGetAliasTypesIndexAliasesSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
