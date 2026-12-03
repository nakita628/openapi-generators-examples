import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteCacheClusterRouter = t.router({
  getActionDeleteCacheCluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CacheClusterId: Schema.String,
          FinalSnapshotIdentifier: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DeleteCacheCluster'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCacheCluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteCacheCluster'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
