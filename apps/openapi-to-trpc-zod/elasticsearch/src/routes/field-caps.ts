import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        fields: TypesFieldsSchema.exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        include_unmapped: z.boolean().default(false).exactOptional(),
        filters: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        types: z.array(z.string()).exactOptional(),
        include_empty_fields: z.boolean().default(true).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFieldCaps: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        fields: TypesFieldsSchema.exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        include_unmapped: z.boolean().default(false).exactOptional(),
        filters: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        types: z.array(z.string()).exactOptional(),
        include_empty_fields: z.boolean().default(true).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
