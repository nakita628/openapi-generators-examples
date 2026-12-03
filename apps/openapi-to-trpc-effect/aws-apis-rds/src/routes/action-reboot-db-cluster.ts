import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionRebootDBClusterRouter = t.router({
  getActionRebootDBCluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBClusterIdentifier: Schema.String,
          Action: Schema.Literal('RebootDBCluster'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRebootDBCluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('RebootDBCluster'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
