import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CommonSearchTypeSchema,
  CommonStringOrStringArraySchema,
  CoreMsearchMultiSearchResultSchema,
} from '../components'

const t = initTRPC.create()

export const msearchRouter = t.router({
  getMsearch: t.procedure
    .input(
      z.object({
        allow_partial_results: z.boolean().default(true).exactOptional(),
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        max_concurrent_searches: z.int32().exactOptional(),
        max_concurrent_shard_requests: z.int32().default(5).exactOptional(),
        pre_filter_shard_size: z.int32().exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        typed_keys: z.boolean().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreMsearchMultiSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMsearch: t.procedure
    .input(
      z.object({
        allow_partial_results: z.boolean().default(true).exactOptional(),
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        max_concurrent_searches: z.int32().exactOptional(),
        max_concurrent_shard_requests: z.int32().default(5).exactOptional(),
        pre_filter_shard_size: z.int32().exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        typed_keys: z.boolean().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreMsearchMultiSearchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMsearchTemplate: t.procedure
    .input(
      z.object({
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        max_concurrent_searches: z.int32().exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        typed_keys: z.boolean().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreMsearchMultiSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMsearchTemplate: t.procedure
    .input(
      z.object({
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        max_concurrent_searches: z.int32().exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        typed_keys: z.boolean().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreMsearchMultiSearchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
