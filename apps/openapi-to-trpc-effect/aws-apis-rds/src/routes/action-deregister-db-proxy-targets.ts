import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDeregisterDBProxyTargetsRouter = t.router({
  getActionDeregisterDBProxyTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBProxyName: Schema.String,
          TargetGroupName: Schema.optionalKey(Schema.String),
          DBInstanceIdentifiers: Schema.optionalKey(Schema.Array(StringSchema)),
          DBClusterIdentifiers: Schema.optionalKey(Schema.Array(StringSchema)),
          Action: Schema.Literal('DeregisterDBProxyTargets'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeregisterDBProxyTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeregisterDBProxyTargets'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
