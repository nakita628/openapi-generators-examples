import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  SearchableSnapshotsCacheStatsNodeSchema,
  SearchableSnapshotsTypesStatsLevelSchema,
  TypesExpandWildcardsSchema,
  TypesNodeIdsSchema,
} from '../components'

const t = initTRPC.create()

export const searchableSnapshotsRouter = t.router({
  getSearchableSnapshotsCacheStats: t.procedure
    .output(v.object({ nodes: v.record(v.string(), SearchableSnapshotsCacheStatsNodeSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchableSnapshotsNodeIdCacheStats: t.procedure
    .input(v.object({ node_id: TypesNodeIdsSchema }))
    .output(v.object({ nodes: v.record(v.string(), SearchableSnapshotsCacheStatsNodeSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchableSnapshotsCacheClear: t.procedure
    .input(
      v.object({
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        allow_no_indices: v.optional(v.boolean()),
        ignore_unavailable: v.optional(v.boolean()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchableSnapshotsStats: t.procedure
    .input(v.object({ level: v.optional(SearchableSnapshotsTypesStatsLevelSchema, 'indices') }))
    .output(v.object({ stats: v.object({}), total: v.object({}) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
