import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionRestoreTableFromClusterSnapshotRouter = t.router({
  getActionRestoreTableFromClusterSnapshot: t.procedure
    .input(
      v.object({
        ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        SnapshotIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        SourceDatabaseName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        SourceSchemaName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        SourceTableName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        TargetDatabaseName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        TargetSchemaName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        NewTableName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        EnableCaseSensitiveIdentifier: v.optional(v.boolean()),
        Action: v.literal('RestoreTableFromClusterSnapshot'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreTableFromClusterSnapshot: t.procedure
    .input(
      v.object({
        Action: v.literal('RestoreTableFromClusterSnapshot'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
