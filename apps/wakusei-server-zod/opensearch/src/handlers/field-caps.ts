import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommonExpandWildcardsSchema,
  CommonFieldsSchema,
  CommonIndicesSchema,
  CommonQueryDslQueryContainerSchema,
  CommonStringOrStringArraySchema,
  CoreFieldCapsFieldCapabilitySchema,
} from '../components'

export const getFieldCaps = os
  .route({
    method: 'GET',
    path: '/_field_caps',
    description: 'Returns the information about the capabilities of fields among multiple indexes.',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      fields: CommonFieldsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      include_unmapped: z.stringbool().default(false).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      index_filter: CommonQueryDslQueryContainerSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      indices: CommonIndicesSchema,
      fields: z.record(z.string(), z.record(z.string(), CoreFieldCapsFieldCapabilitySchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFieldCaps = os
  .route({
    method: 'POST',
    path: '/_field_caps',
    description: 'Returns the information about the capabilities of fields among multiple indexes.',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      fields: CommonFieldsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      include_unmapped: z.stringbool().default(false).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      index_filter: CommonQueryDslQueryContainerSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      indices: CommonIndicesSchema,
      fields: z.record(z.string(), z.record(z.string(), CoreFieldCapsFieldCapabilitySchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
