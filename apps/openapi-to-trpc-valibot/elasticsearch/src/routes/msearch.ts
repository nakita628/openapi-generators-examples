import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GlobalMsearchMultiSearchResultSchema,
  GlobalMsearchRequestItemSchema,
  GlobalMsearchTemplateRequestItemSchema,
  TypesExpandWildcardsSchema,
  TypesIndicesSchema,
  TypesRoutingSchema,
  TypesSearchTypeSchema,
} from '../components'

const t = initTRPC.create()

export const msearchRouter = t.router({
  getMsearch: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean()),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_throttled: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean(), false),
        include_named_queries_score: v.optional(v.boolean(), false),
        index: v.optional(TypesIndicesSchema),
        max_concurrent_searches: v.optional(v.number()),
        max_concurrent_shard_requests: v.optional(v.number(), 5),
        pre_filter_shard_size: v.optional(v.number()),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        routing: v.optional(TypesRoutingSchema),
        search_type: v.optional(TypesSearchTypeSchema),
        typed_keys: v.optional(v.boolean()),
        body: v.array(GlobalMsearchRequestItemSchema),
      }),
    )
    .output(GlobalMsearchMultiSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMsearch: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean()),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_throttled: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean(), false),
        include_named_queries_score: v.optional(v.boolean(), false),
        index: v.optional(TypesIndicesSchema),
        max_concurrent_searches: v.optional(v.number()),
        max_concurrent_shard_requests: v.optional(v.number(), 5),
        pre_filter_shard_size: v.optional(v.number()),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        routing: v.optional(TypesRoutingSchema),
        search_type: v.optional(TypesSearchTypeSchema),
        typed_keys: v.optional(v.boolean()),
        body: v.array(GlobalMsearchRequestItemSchema),
      }),
    )
    .output(GlobalMsearchMultiSearchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMsearchTemplate: t.procedure
    .input(
      v.object({
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        max_concurrent_searches: v.optional(v.number()),
        search_type: v.optional(TypesSearchTypeSchema),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        typed_keys: v.optional(v.boolean(), false),
        body: v.array(GlobalMsearchTemplateRequestItemSchema),
      }),
    )
    .output(GlobalMsearchMultiSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMsearchTemplate: t.procedure
    .input(
      v.object({
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        max_concurrent_searches: v.optional(v.number()),
        search_type: v.optional(TypesSearchTypeSchema),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        typed_keys: v.optional(v.boolean(), false),
        body: v.array(GlobalMsearchTemplateRequestItemSchema),
      }),
    )
    .output(GlobalMsearchMultiSearchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
