import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionStartDBInstanceAutomatedBackupsReplicationRouter = t.router({
  getActionStartDBInstanceAutomatedBackupsReplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SourceDBInstanceArn: Schema.String,
          BackupRetentionPeriod: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          KmsKeyId: Schema.optionalKey(Schema.String),
          PreSignedUrl: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('StartDBInstanceAutomatedBackupsReplication'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartDBInstanceAutomatedBackupsReplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('StartDBInstanceAutomatedBackupsReplication'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
