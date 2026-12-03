import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionPromoteReadReplicaRouter = t.router({
  getActionPromoteReadReplica: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBInstanceIdentifier: Schema.String,
          BackupRetentionPeriod: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          PreferredBackupWindow: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('PromoteReadReplica'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPromoteReadReplica: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('PromoteReadReplica'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
