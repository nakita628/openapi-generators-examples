import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionFailoverDBClusterRouter = t.router({
  getActionFailoverDBCluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBClusterIdentifier: Schema.optionalKey(Schema.String),
          TargetDBInstanceIdentifier: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('FailoverDBCluster'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionFailoverDBCluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('FailoverDBCluster'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
