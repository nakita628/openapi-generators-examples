import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CommonExpandWildcardsSchema,
  CommonStringOrStringArraySchema,
  IndicesShardStoresIndicesShardStoresSchema,
  IndicesShardStoresShardStoreStatusSchema,
} from '../components'

const t = initTRPC.create()

export const shardStoresRouter = t.router({
  getShardStores: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean(), false),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
        status: v.optional(
          v.union([
            IndicesShardStoresShardStoreStatusSchema,
            v.array(IndicesShardStoresShardStoreStatusSchema),
          ]),
          ['yellow', 'red'],
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.object({ indices: v.record(v.string(), IndicesShardStoresIndicesShardStoresSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
