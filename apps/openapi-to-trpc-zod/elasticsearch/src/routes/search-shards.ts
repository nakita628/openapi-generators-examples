import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        allow_no_indices: z.boolean().default(false).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        preference: z.string().exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        nodes: z.record(z.string(), GlobalSearchShardsSearchShardsNodeAttributesSchema),
        shards: z.array(z.array(TypesNodeShardSchema)),
        indices: z.record(z.string(), GlobalSearchShardsShardStoreIndexSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchShards: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().default(false).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        preference: z.string().exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        nodes: z.record(z.string(), GlobalSearchShardsSearchShardsNodeAttributesSchema),
        shards: z.array(z.array(TypesNodeShardSchema)),
        indices: z.record(z.string(), GlobalSearchShardsShardStoreIndexSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
