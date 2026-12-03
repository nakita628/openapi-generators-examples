import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  IndicesShardStoresIndicesShardStoresSchema,
  IndicesShardStoresShardStoreStatusSchema,
  TypesExpandWildcardsSchema,
} from '../components'

const t = initTRPC.create()

export const shardStoresRouter = t.router({
  getShardStores: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
        status: v.optional(
          v.union([
            IndicesShardStoresShardStoreStatusSchema,
            v.array(IndicesShardStoresShardStoreStatusSchema),
          ]),
        ),
      }),
    )
    .output(v.object({ indices: v.record(v.string(), IndicesShardStoresIndicesShardStoresSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
