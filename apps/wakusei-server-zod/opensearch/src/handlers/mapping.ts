import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommonDurationSchema,
  CommonExpandWildcardsSchema,
  CommonFieldsSchema,
  CommonIndicesSchema,
  CommonStringOrStringArraySchema,
  IndicesGetFieldMappingTypeFieldMappingsSchema,
  IndicesGetMappingIndexMappingRecordSchema,
} from '../components'

export const getMapping = os
  .route({
    method: 'GET',
    path: '/_mapping',
    description: 'Returns mappings for one or more indexes.',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().exactOptional(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      index: CommonIndicesSchema.exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.record(z.string(), IndicesGetMappingIndexMappingRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMappingFieldFields = os
  .route({
    method: 'GET',
    path: '/_mapping/field/{fields}',
    description: 'Returns mapping for one or more fields.',
  })
  .input(
    z.object({
      fields: CommonFieldsSchema,
      allow_no_indices: z.stringbool().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      include_defaults: z.stringbool().exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.record(z.string(), IndicesGetFieldMappingTypeFieldMappingsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
