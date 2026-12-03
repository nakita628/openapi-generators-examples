import { os } from '@orpc/server'
import * as z from 'zod'
import {
  IndicesGetFieldMappingTypeFieldMappingsSchema,
  IndicesGetMappingIndexMappingRecordSchema,
  TypesDurationSchema,
  TypesExpandWildcardsSchema,
  TypesFieldsSchema,
} from '../components'

export const getMappingFieldFields = os
  .route({
    method: 'GET',
    path: '/_mapping/field/{fields}',
    tags: ['indices'],
    summary: 'Get field mapping definitions',
    description:
      "Retrieves mapping definitions for one or more fields.\nFor data streams, the API retrieves field mappings for the stream’s backing indices.\n\nThis API is useful if you don't need a complete mapping or if an index mapping contains a large number of fields.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n",
  })
  .input(
    z.object({
      fields: TypesFieldsSchema,
      allow_no_indices: z.stringbool().default(true).exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      include_defaults: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.record(z.string(), IndicesGetFieldMappingTypeFieldMappingsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMapping = os
  .route({
    method: 'GET',
    path: '/_mapping',
    tags: ['indices'],
    summary: 'Get mapping definitions',
    description:
      'For data streams, the API retrieves mappings for the stream’s backing indices.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().default(true).exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
    }),
  )
  .output(z.record(z.string(), IndicesGetMappingIndexMappingRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
