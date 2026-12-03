import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionStartDBInstanceAutomatedBackupsReplicationRouter = t.router({
  getActionStartDBInstanceAutomatedBackupsReplication: t.procedure
    .input(
      z.object({
        SourceDBInstanceArn: z.string(),
        BackupRetentionPeriod: z.int().exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        PreSignedUrl: z.string().exactOptional(),
        Action: z.literal('StartDBInstanceAutomatedBackupsReplication'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartDBInstanceAutomatedBackupsReplication: t.procedure
    .input(
      z.object({
        Action: z.literal('StartDBInstanceAutomatedBackupsReplication'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
