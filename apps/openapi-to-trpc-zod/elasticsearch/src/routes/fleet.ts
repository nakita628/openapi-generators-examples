import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        allow_no_indices: z.boolean().exactOptional(),
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.exactOptional(),
        ignore_throttled: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        max_concurrent_searches: z.number().exactOptional(),
        max_concurrent_shard_requests: z.number().default(5).exactOptional(),
        pre_filter_shard_size: z.number().exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        typed_keys: z.boolean().exactOptional(),
        wait_for_checkpoints: z.array(FleetTypesCheckpointSchema).default([]).exactOptional(),
        allow_partial_search_results: z.boolean().exactOptional(),
        body: z.array(GlobalMsearchRequestItemSchema),
      }),
    )
    .output(z.object({ docs: z.array(GlobalMsearchResponseItemSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFleetFleetMsearch: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().exactOptional(),
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.exactOptional(),
        ignore_throttled: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        max_concurrent_searches: z.number().exactOptional(),
        max_concurrent_shard_requests: z.number().default(5).exactOptional(),
        pre_filter_shard_size: z.number().exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        typed_keys: z.boolean().exactOptional(),
        wait_for_checkpoints: z.array(FleetTypesCheckpointSchema).default([]).exactOptional(),
        allow_partial_search_results: z.boolean().exactOptional(),
        body: z.array(GlobalMsearchRequestItemSchema),
      }),
    )
    .output(z.object({ docs: z.array(GlobalMsearchResponseItemSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
