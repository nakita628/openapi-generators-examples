import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  SearchableSnapshotsCacheStatsNodeSchema,
  SearchableSnapshotsTypesStatsLevelSchema,
  TypesExpandWildcardsSchema,
  TypesNodeIdsSchema,
} from '../components'

const t = initTRPC.create()

export const searchableSnapshotsRouter = t.router({
  getSearchableSnapshotsCacheStats: t.procedure
    .output(z.object({ nodes: z.record(z.string(), SearchableSnapshotsCacheStatsNodeSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchableSnapshotsNodeIdCacheStats: t.procedure
    .input(z.object({ node_id: TypesNodeIdsSchema }))
    .output(z.object({ nodes: z.record(z.string(), SearchableSnapshotsCacheStatsNodeSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchableSnapshotsCacheClear: t.procedure
    .input(
      z.object({
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        allow_no_indices: z.boolean().exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchableSnapshotsStats: t.procedure
    .input(
      z.object({
        level: SearchableSnapshotsTypesStatsLevelSchema.default('indices').exactOptional(),
      }),
    )
    .output(z.object({ stats: z.object({}), total: z.object({}) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
