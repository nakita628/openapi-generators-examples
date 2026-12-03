import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IndicesResolveClusterResolveClusterInfoSchema,
  IndicesResolveIndexResolveIndexAliasItemSchema,
  IndicesResolveIndexResolveIndexDataStreamsItemSchema,
  IndicesResolveIndexResolveIndexItemSchema,
  IndicesTypesIndexModeSchema,
  TypesDurationSchema,
  TypesExpandWildcardsSchema,
  TypesNamesSchema,
} from '../components'

const t = initTRPC.create()

export const resolveRouter = t.router({
  getResolveCluster: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_throttled: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        timeout: TypesDurationSchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesResolveClusterResolveClusterInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResolveClusterName: t.procedure
    .input(
      z.object({
        name: TypesNamesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_throttled: z.boolean().default(false).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        timeout: TypesDurationSchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesResolveClusterResolveClusterInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResolveIndexName: t.procedure
    .input(
      z.object({
        name: TypesNamesSchema,
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        allow_no_indices: z.boolean().default(true).exactOptional(),
        mode: z
          .xor([IndicesTypesIndexModeSchema, z.array(IndicesTypesIndexModeSchema)])
          .exactOptional(),
        body: z.object({}),
      }),
    )
    .output(
      z.object({
        indices: z.array(IndicesResolveIndexResolveIndexItemSchema),
        aliases: z.array(IndicesResolveIndexResolveIndexAliasItemSchema),
        data_streams: z.array(IndicesResolveIndexResolveIndexDataStreamsItemSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResolveIndexName: t.procedure
    .input(
      z.object({
        name: TypesNamesSchema,
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        allow_no_indices: z.boolean().default(true).exactOptional(),
        mode: z
          .xor([IndicesTypesIndexModeSchema, z.array(IndicesTypesIndexModeSchema)])
          .exactOptional(),
        body: z.object({}),
      }),
    )
    .output(
      z.object({
        indices: z.array(IndicesResolveIndexResolveIndexItemSchema),
        aliases: z.array(IndicesResolveIndexResolveIndexAliasItemSchema),
        data_streams: z.array(IndicesResolveIndexResolveIndexDataStreamsItemSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
