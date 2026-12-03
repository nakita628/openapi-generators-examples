import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionRegisterDBProxyTargetsRouter = t.router({
  getActionRegisterDBProxyTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBProxyName: Schema.String,
          TargetGroupName: Schema.optionalKey(Schema.String),
          DBInstanceIdentifiers: Schema.optionalKey(Schema.Array(StringSchema)),
          DBClusterIdentifiers: Schema.optionalKey(Schema.Array(StringSchema)),
          Action: Schema.Literal('RegisterDBProxyTargets'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRegisterDBProxyTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('RegisterDBProxyTargets'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
