import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CommonSearchTypeSchema,
  CommonStringOrStringArraySchema,
  CoreMsearchMultiSearchResultSchema,
} from '../components'

const t = initTRPC.create()

export const msearchRouter = t.router({
  getMsearch: t.procedure
    .input(
      v.object({
        allow_partial_results: v.optional(v.boolean(), true),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        max_concurrent_searches: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max_concurrent_shard_requests: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          5,
        ),
        pre_filter_shard_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        search_type: v.optional(CommonSearchTypeSchema),
        typed_keys: v.optional(v.boolean()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreMsearchMultiSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMsearch: t.procedure
    .input(
      v.object({
        allow_partial_results: v.optional(v.boolean(), true),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        max_concurrent_searches: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max_concurrent_shard_requests: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          5,
        ),
        pre_filter_shard_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        search_type: v.optional(CommonSearchTypeSchema),
        typed_keys: v.optional(v.boolean()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreMsearchMultiSearchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMsearchTemplate: t.procedure
    .input(
      v.object({
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        max_concurrent_searches: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        search_type: v.optional(CommonSearchTypeSchema),
        typed_keys: v.optional(v.boolean()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreMsearchMultiSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMsearchTemplate: t.procedure
    .input(
      v.object({
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        max_concurrent_searches: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        search_type: v.optional(CommonSearchTypeSchema),
        typed_keys: v.optional(v.boolean()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreMsearchMultiSearchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
