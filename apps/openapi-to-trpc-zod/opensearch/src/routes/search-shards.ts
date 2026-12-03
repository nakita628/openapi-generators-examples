import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        preference: z.string().default('random').exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        slice: CommonSlicedScrollSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        nodes: z.record(z.string(), CommonNodeAttributesSchema),
        shards: z.array(z.array(CommonNodeShardSchema)),
        indices: z.record(z.string(), CoreSearchShardsShardStoreIndexSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchShards: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        preference: z.string().default('random').exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        slice: CommonSlicedScrollSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        nodes: z.record(z.string(), CommonNodeAttributesSchema),
        shards: z.array(z.array(CommonNodeShardSchema)),
        indices: z.record(z.string(), CoreSearchShardsShardStoreIndexSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
