import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionRemoveRoleFromDBClusterRouter = t.router({
  getActionRemoveRoleFromDBCluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBClusterIdentifier: Schema.String,
          RoleArn: Schema.String,
          FeatureName: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('RemoveRoleFromDBCluster'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemoveRoleFromDBCluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('RemoveRoleFromDBCluster'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
