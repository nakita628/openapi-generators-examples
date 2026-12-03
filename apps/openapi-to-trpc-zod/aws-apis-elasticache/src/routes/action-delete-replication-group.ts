import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteReplicationGroupRouter = t.router({
  getActionDeleteReplicationGroup: t.procedure
    .input(
      z.object({
        ReplicationGroupId: z.string(),
        RetainPrimaryCluster: z.boolean().exactOptional(),
        FinalSnapshotIdentifier: z.string().exactOptional(),
        Action: z.literal('DeleteReplicationGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteReplicationGroup: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteReplicationGroup'), Version: z.literal('2015-02-02') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
