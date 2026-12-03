import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionSwitchoverReadReplicaRouter = t.router({
  getActionSwitchoverReadReplica: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBInstanceIdentifier: Schema.String,
          Action: Schema.Literal('SwitchoverReadReplica'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSwitchoverReadReplica: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('SwitchoverReadReplica'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
