import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GlobalFieldCapsFieldCapabilitySchema,
  TypesExpandWildcardsSchema,
  TypesFieldsSchema,
  TypesIndicesSchema,
  TypesMappingRuntimeFieldsSchema,
  TypesQueryDslQueryContainerSchema,
} from '../components'

export const getFieldCaps = os
  .route({
    method: 'GET',
    path: '/_field_caps',
    tags: ['search'],
    summary: 'Get the field capabilities',
    description:
      'Get information about the capabilities of fields among multiple indices.\n\nFor data streams, the API returns field capabilities among the stream’s backing indices.\nIt returns runtime fields like any other field.\nFor example, a runtime field with a type of keyword is returned the same as any other field that belongs to the `keyword` family.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`,`read`\n',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().default(true).exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      fields: TypesFieldsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      include_unmapped: z.stringbool().default(false).exactOptional(),
      filters: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ])
        .exactOptional(),
      types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      include_empty_fields: z.stringbool().default(true).exactOptional(),
      index_filter: TypesQueryDslQueryContainerSchema.meta({
        description:
          'Filter indices if the provided query rewrites to `match_none` on every shard.\n\nIMPORTANT: The filtering is done on a best-effort basis, it uses index statistics and mappings to rewrite queries to `match_none` instead of fully running the request.\nFor instance a range query over a date field can rewrite to `match_none` if all documents within a shard (including deleted documents) are outside of the provided range.\nHowever, not all queries can rewrite to `match_none` so this API may return an index even if the provided filter matches no document.',
      }).exactOptional(),
      runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
        description:
          'Define ad-hoc runtime fields in the request similar to the way it is done in search requests.\nThese fields exist only as part of the query and take precedence over fields defined with the same name in the index mappings.',
      }).exactOptional(),
    }),
  )
  .output(
    z.object({
      indices: TypesIndicesSchema.meta({
        description:
          'The list of indices where this field has the same type family, or null if all indices have the same type family for the field.',
      }),
      fields: z.record(z.string(), z.record(z.string(), GlobalFieldCapsFieldCapabilitySchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFieldCaps = os
  .route({
    method: 'POST',
    path: '/_field_caps',
    tags: ['search'],
    summary: 'Get the field capabilities',
    description:
      'Get information about the capabilities of fields among multiple indices.\n\nFor data streams, the API returns field capabilities among the stream’s backing indices.\nIt returns runtime fields like any other field.\nFor example, a runtime field with a type of keyword is returned the same as any other field that belongs to the `keyword` family.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`,`read`\n',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().default(true).exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      fields: TypesFieldsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      include_unmapped: z.stringbool().default(false).exactOptional(),
      filters: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ])
        .exactOptional(),
      types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      include_empty_fields: z.stringbool().default(true).exactOptional(),
      index_filter: TypesQueryDslQueryContainerSchema.meta({
        description:
          'Filter indices if the provided query rewrites to `match_none` on every shard.\n\nIMPORTANT: The filtering is done on a best-effort basis, it uses index statistics and mappings to rewrite queries to `match_none` instead of fully running the request.\nFor instance a range query over a date field can rewrite to `match_none` if all documents within a shard (including deleted documents) are outside of the provided range.\nHowever, not all queries can rewrite to `match_none` so this API may return an index even if the provided filter matches no document.',
      }).exactOptional(),
      runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
        description:
          'Define ad-hoc runtime fields in the request similar to the way it is done in search requests.\nThese fields exist only as part of the query and take precedence over fields defined with the same name in the index mappings.',
      }).exactOptional(),
    }),
  )
  .output(
    z.object({
      indices: TypesIndicesSchema.meta({
        description:
          'The list of indices where this field has the same type family, or null if all indices have the same type family for the field.',
      }),
      fields: z.record(z.string(), z.record(z.string(), GlobalFieldCapsFieldCapabilitySchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
