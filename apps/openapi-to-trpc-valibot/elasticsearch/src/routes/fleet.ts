import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FleetTypesCheckpointSchema,
  GlobalMsearchRequestItemSchema,
  GlobalMsearchResponseItemSchema,
  TypesExpandWildcardsSchema,
  TypesSearchTypeSchema,
} from '../components'

const t = initTRPC.create()

export const fleetRouter = t.router({
  getFleetFleetMsearch: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean()),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema),
        ignore_throttled: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean(), false),
        max_concurrent_searches: v.optional(v.number()),
        max_concurrent_shard_requests: v.optional(v.number(), 5),
        pre_filter_shard_size: v.optional(v.number()),
        search_type: v.optional(TypesSearchTypeSchema),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        typed_keys: v.optional(v.boolean()),
        wait_for_checkpoints: v.optional(v.array(FleetTypesCheckpointSchema), []),
        allow_partial_search_results: v.optional(v.boolean()),
        body: v.array(GlobalMsearchRequestItemSchema),
      }),
    )
    .output(v.object({ docs: v.array(GlobalMsearchResponseItemSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFleetFleetMsearch: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean()),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema),
        ignore_throttled: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean(), false),
        max_concurrent_searches: v.optional(v.number()),
        max_concurrent_shard_requests: v.optional(v.number(), 5),
        pre_filter_shard_size: v.optional(v.number()),
        search_type: v.optional(TypesSearchTypeSchema),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        typed_keys: v.optional(v.boolean()),
        wait_for_checkpoints: v.optional(v.array(FleetTypesCheckpointSchema), []),
        allow_partial_search_results: v.optional(v.boolean()),
        body: v.array(GlobalMsearchRequestItemSchema),
      }),
    )
    .output(v.object({ docs: v.array(GlobalMsearchResponseItemSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
