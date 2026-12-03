import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  SearchableSnapshotsCacheStatsNodeSchema,
  SearchableSnapshotsTypesStatsLevelSchema,
  TypesExpandWildcardsSchema,
  TypesNodeIdsSchema,
} from '../components'

const t = initTRPC.create()

export const searchableSnapshotsRouter = t.router({
  getSearchableSnapshotsCacheStats: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodes: Schema.Record(Schema.String, SearchableSnapshotsCacheStatsNodeSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchableSnapshotsNodeIdCacheStats: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ node_id: TypesNodeIdsSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodes: Schema.Record(Schema.String, SearchableSnapshotsCacheStatsNodeSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchableSnapshotsCacheClear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchableSnapshotsStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          level: SearchableSnapshotsTypesStatsLevelSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('indices')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stats: Schema.Struct({}), total: Schema.Struct({}) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
