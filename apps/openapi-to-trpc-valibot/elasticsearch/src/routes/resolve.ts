import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_throttled: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean(), false),
        timeout: v.optional(TypesDurationSchema),
      }),
    )
    .output(v.record(v.string(), IndicesResolveClusterResolveClusterInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResolveClusterName: t.procedure
    .input(
      v.object({
        name: TypesNamesSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_throttled: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean(), false),
        timeout: v.optional(TypesDurationSchema),
      }),
    )
    .output(v.record(v.string(), IndicesResolveClusterResolveClusterInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResolveIndexName: t.procedure
    .input(
      v.object({
        name: TypesNamesSchema,
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
        allow_no_indices: v.optional(v.boolean(), true),
        mode: v.optional(
          v.union([IndicesTypesIndexModeSchema, v.array(IndicesTypesIndexModeSchema)]),
        ),
        body: v.object({}),
      }),
    )
    .output(
      v.object({
        indices: v.array(IndicesResolveIndexResolveIndexItemSchema),
        aliases: v.array(IndicesResolveIndexResolveIndexAliasItemSchema),
        data_streams: v.array(IndicesResolveIndexResolveIndexDataStreamsItemSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResolveIndexName: t.procedure
    .input(
      v.object({
        name: TypesNamesSchema,
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
        allow_no_indices: v.optional(v.boolean(), true),
        mode: v.optional(
          v.union([IndicesTypesIndexModeSchema, v.array(IndicesTypesIndexModeSchema)]),
        ),
        body: v.object({}),
      }),
    )
    .output(
      v.object({
        indices: v.array(IndicesResolveIndexResolveIndexItemSchema),
        aliases: v.array(IndicesResolveIndexResolveIndexAliasItemSchema),
        data_streams: v.array(IndicesResolveIndexResolveIndexDataStreamsItemSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
