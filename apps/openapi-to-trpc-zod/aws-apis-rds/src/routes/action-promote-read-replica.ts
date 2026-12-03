import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionPromoteReadReplicaRouter = t.router({
  getActionPromoteReadReplica: t.procedure
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        BackupRetentionPeriod: z.int().exactOptional(),
        PreferredBackupWindow: z.string().exactOptional(),
        Action: z.literal('PromoteReadReplica'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPromoteReadReplica: t.procedure
    .input(z.object({ Action: z.literal('PromoteReadReplica'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
