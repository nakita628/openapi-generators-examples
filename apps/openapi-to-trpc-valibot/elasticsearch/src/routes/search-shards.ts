import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GlobalSearchShardsSearchShardsNodeAttributesSchema,
  GlobalSearchShardsShardStoreIndexSchema,
  TypesDurationSchema,
  TypesExpandWildcardsSchema,
  TypesNodeShardSchema,
  TypesRoutingSchema,
} from '../components'

const t = initTRPC.create()

export const searchShardsRouter = t.router({
  getSearchShards: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean(), false),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        preference: v.optional(v.string()),
        routing: v.optional(TypesRoutingSchema),
      }),
    )
    .output(
      v.object({
        nodes: v.record(v.string(), GlobalSearchShardsSearchShardsNodeAttributesSchema),
        shards: v.array(v.array(TypesNodeShardSchema)),
        indices: v.record(v.string(), GlobalSearchShardsShardStoreIndexSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchShards: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean(), false),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        preference: v.optional(v.string()),
        routing: v.optional(TypesRoutingSchema),
      }),
    )
    .output(
      v.object({
        nodes: v.record(v.string(), GlobalSearchShardsSearchShardsNodeAttributesSchema),
        shards: v.array(v.array(TypesNodeShardSchema)),
        indices: v.record(v.string(), GlobalSearchShardsShardStoreIndexSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
