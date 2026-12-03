import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionAddRoleToDBClusterRouter = t.router({
  getActionAddRoleToDBCluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBClusterIdentifier: Schema.String,
          RoleArn: Schema.String,
          FeatureName: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('AddRoleToDBCluster'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAddRoleToDBCluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('AddRoleToDBCluster'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
