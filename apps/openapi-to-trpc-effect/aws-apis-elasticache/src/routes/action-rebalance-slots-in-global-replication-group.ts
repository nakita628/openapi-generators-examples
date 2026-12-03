import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionRebalanceSlotsInGlobalReplicationGroupRouter = t.router({
  getActionRebalanceSlotsInGlobalReplicationGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GlobalReplicationGroupId: Schema.String,
          ApplyImmediately: Schema.Boolean,
          Action: Schema.Literal('RebalanceSlotsInGlobalReplicationGroup'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRebalanceSlotsInGlobalReplicationGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('RebalanceSlotsInGlobalReplicationGroup'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
