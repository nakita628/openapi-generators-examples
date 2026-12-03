import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        allow_no_indices: z.boolean().default(false).exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        status: z
          .xor([
            IndicesShardStoresShardStoreStatusSchema,
            z.array(IndicesShardStoresShardStoreStatusSchema),
          ])
          .default(['yellow', 'red'])
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ indices: z.record(z.string(), IndicesShardStoresIndicesShardStoresSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
