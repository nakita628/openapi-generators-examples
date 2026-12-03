import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionRestoreTableFromClusterSnapshotRouter = t.router({
  getActionRestoreTableFromClusterSnapshot: t.procedure
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        SnapshotIdentifier: z.string().max(2147483647),
        SourceDatabaseName: z.string().max(2147483647),
        SourceSchemaName: z.string().max(2147483647).exactOptional(),
        SourceTableName: z.string().max(2147483647),
        TargetDatabaseName: z.string().max(2147483647).exactOptional(),
        TargetSchemaName: z.string().max(2147483647).exactOptional(),
        NewTableName: z.string().max(2147483647),
        EnableCaseSensitiveIdentifier: z.boolean().exactOptional(),
        Action: z.literal('RestoreTableFromClusterSnapshot'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreTableFromClusterSnapshot: t.procedure
    .input(
      z.object({
        Action: z.literal('RestoreTableFromClusterSnapshot'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
