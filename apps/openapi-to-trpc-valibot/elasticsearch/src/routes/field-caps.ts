import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GlobalFieldCapsFieldCapabilitySchema,
  TypesExpandWildcardsSchema,
  TypesFieldsSchema,
  TypesIndicesSchema,
  TypesMappingRuntimeFieldsSchema,
  TypesQueryDslQueryContainerSchema,
} from '../components'

const t = initTRPC.create()

export const fieldCapsRouter = t.router({
  getFieldCaps: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        fields: v.optional(TypesFieldsSchema),
        ignore_unavailable: v.optional(v.boolean(), false),
        include_unmapped: v.optional(v.boolean(), false),
        filters: v.optional(v.union([v.string(), v.array(v.string())])),
        types: v.optional(v.array(v.string())),
        include_empty_fields: v.optional(v.boolean(), true),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFieldCaps: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        fields: v.optional(TypesFieldsSchema),
        ignore_unavailable: v.optional(v.boolean(), false),
        include_unmapped: v.optional(v.boolean(), false),
        filters: v.optional(v.union([v.string(), v.array(v.string())])),
        types: v.optional(v.array(v.string())),
        include_empty_fields: v.optional(v.boolean(), true),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
