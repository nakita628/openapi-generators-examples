import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CommonExpandWildcardsSchema,
  CommonNodeAttributesSchema,
  CommonNodeShardSchema,
  CommonSlicedScrollSchema,
  CommonStringOrStringArraySchema,
  CoreSearchShardsShardStoreIndexSchema,
} from '../components'

const t = initTRPC.create()

export const searchShardsRouter = t.router({
  getSearchShards: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_unavailable: v.optional(v.boolean()),
        local: v.optional(v.boolean(), false),
        preference: v.optional(v.string(), 'random'),
        routing: v.optional(CommonStringOrStringArraySchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        slice: v.optional(CommonSlicedScrollSchema),
      }),
    )
    .output(
      v.object({
        nodes: v.record(v.string(), CommonNodeAttributesSchema),
        shards: v.array(v.array(CommonNodeShardSchema)),
        indices: v.record(v.string(), CoreSearchShardsShardStoreIndexSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchShards: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_unavailable: v.optional(v.boolean()),
        local: v.optional(v.boolean(), false),
        preference: v.optional(v.string(), 'random'),
        routing: v.optional(CommonStringOrStringArraySchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        slice: v.optional(CommonSlicedScrollSchema),
      }),
    )
    .output(
      v.object({
        nodes: v.record(v.string(), CommonNodeAttributesSchema),
        shards: v.array(v.array(CommonNodeShardSchema)),
        indices: v.record(v.string(), CoreSearchShardsShardStoreIndexSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
