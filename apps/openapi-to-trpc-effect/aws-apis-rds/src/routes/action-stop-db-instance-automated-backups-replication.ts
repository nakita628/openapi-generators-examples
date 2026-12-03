import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionStopDBInstanceAutomatedBackupsReplicationRouter = t.router({
  getActionStopDBInstanceAutomatedBackupsReplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SourceDBInstanceArn: Schema.String,
          Action: Schema.Literal('StopDBInstanceAutomatedBackupsReplication'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStopDBInstanceAutomatedBackupsReplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('StopDBInstanceAutomatedBackupsReplication'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
