import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      name: TypesNamesSchema,
      allow_no_indices: z.stringbool().default(true).exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('all').exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
    }),
  )
  .output(z.record(z.string(), IndicesGetAliasTypesIndexAliasesSchema))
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
    z.object({
      allow_no_indices: z.stringbool().default(true).exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('all').exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
    }),
  )
  .output(z.record(z.string(), IndicesGetAliasTypesIndexAliasesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
