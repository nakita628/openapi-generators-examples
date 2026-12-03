import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        allow_no_indices: z.boolean().exactOptional(),
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_throttled: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        include_named_queries_score: z.boolean().default(false).exactOptional(),
        index: TypesIndicesSchema.exactOptional(),
        max_concurrent_searches: z.number().exactOptional(),
        max_concurrent_shard_requests: z.number().default(5).exactOptional(),
        pre_filter_shard_size: z.number().exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        typed_keys: z.boolean().exactOptional(),
        body: z.array(GlobalMsearchRequestItemSchema),
      }),
    )
    .output(GlobalMsearchMultiSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMsearch: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().exactOptional(),
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_throttled: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        include_named_queries_score: z.boolean().default(false).exactOptional(),
        index: TypesIndicesSchema.exactOptional(),
        max_concurrent_searches: z.number().exactOptional(),
        max_concurrent_shard_requests: z.number().default(5).exactOptional(),
        pre_filter_shard_size: z.number().exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        typed_keys: z.boolean().exactOptional(),
        body: z.array(GlobalMsearchRequestItemSchema),
      }),
    )
    .output(GlobalMsearchMultiSearchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMsearchTemplate: t.procedure
    .input(
      z.object({
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        max_concurrent_searches: z.number().exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        typed_keys: z.boolean().default(false).exactOptional(),
        body: z.array(GlobalMsearchTemplateRequestItemSchema),
      }),
    )
    .output(GlobalMsearchMultiSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMsearchTemplate: t.procedure
    .input(
      z.object({
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        max_concurrent_searches: z.number().exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        typed_keys: z.boolean().default(false).exactOptional(),
        body: z.array(GlobalMsearchTemplateRequestItemSchema),
      }),
    )
    .output(GlobalMsearchMultiSearchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
