import { os } from '@orpc/server'
import * as v from 'valibot'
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
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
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
      include_unmapped: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      filters: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      include_empty_fields: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      index_filter: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description(
            'Filter indices if the provided query rewrites to `match_none` on every shard.\n\nIMPORTANT: The filtering is done on a best-effort basis, it uses index statistics and mappings to rewrite queries to `match_none` instead of fully running the request.\nFor instance a range query over a date field can rewrite to `match_none` if all documents within a shard (including deleted documents) are outside of the provided range.\nHowever, not all queries can rewrite to `match_none` so this API may return an index even if the provided filter matches no document.',
          ),
        ),
      ),
      runtime_mappings: v.optional(
        v.pipe(
          TypesMappingRuntimeFieldsSchema,
          v.description(
            'Define ad-hoc runtime fields in the request similar to the way it is done in search requests.\nThese fields exist only as part of the query and take precedence over fields defined with the same name in the index mappings.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      indices: v.pipe(
        TypesIndicesSchema,
        v.description(
          'The list of indices where this field has the same type family, or null if all indices have the same type family for the field.',
        ),
      ),
      fields: v.record(v.string(), v.record(v.string(), GlobalFieldCapsFieldCapabilitySchema)),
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
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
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
      include_unmapped: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      filters: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      include_empty_fields: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      index_filter: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description(
            'Filter indices if the provided query rewrites to `match_none` on every shard.\n\nIMPORTANT: The filtering is done on a best-effort basis, it uses index statistics and mappings to rewrite queries to `match_none` instead of fully running the request.\nFor instance a range query over a date field can rewrite to `match_none` if all documents within a shard (including deleted documents) are outside of the provided range.\nHowever, not all queries can rewrite to `match_none` so this API may return an index even if the provided filter matches no document.',
          ),
        ),
      ),
      runtime_mappings: v.optional(
        v.pipe(
          TypesMappingRuntimeFieldsSchema,
          v.description(
            'Define ad-hoc runtime fields in the request similar to the way it is done in search requests.\nThese fields exist only as part of the query and take precedence over fields defined with the same name in the index mappings.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      indices: v.pipe(
        TypesIndicesSchema,
        v.description(
          'The list of indices where this field has the same type family, or null if all indices have the same type family for the field.',
        ),
      ),
      fields: v.record(v.string(), v.record(v.string(), GlobalFieldCapsFieldCapabilitySchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
