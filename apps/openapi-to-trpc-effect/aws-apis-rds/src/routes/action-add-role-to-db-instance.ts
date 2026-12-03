import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionAddRoleToDBInstanceRouter = t.router({
  getActionAddRoleToDBInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBInstanceIdentifier: Schema.String,
          RoleArn: Schema.String,
          FeatureName: Schema.String,
          Action: Schema.Literal('AddRoleToDBInstance'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAddRoleToDBInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('AddRoleToDBInstance'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
