import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionStartDBInstanceAutomatedBackupsReplicationRouter = t.router({
  getActionStartDBInstanceAutomatedBackupsReplication: t.procedure
    .input(
      v.object({
        SourceDBInstanceArn: v.string(),
        BackupRetentionPeriod: v.optional(v.pipe(v.number(), v.integer())),
        KmsKeyId: v.optional(v.string()),
        PreSignedUrl: v.optional(v.string()),
        Action: v.literal('StartDBInstanceAutomatedBackupsReplication'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartDBInstanceAutomatedBackupsReplication: t.procedure
    .input(
      v.object({
        Action: v.literal('StartDBInstanceAutomatedBackupsReplication'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
