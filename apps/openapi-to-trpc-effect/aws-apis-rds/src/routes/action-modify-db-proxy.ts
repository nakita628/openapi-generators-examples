import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StringSchema, UserAuthConfigSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBProxyRouter = t.router({
  getActionModifyDBProxy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBProxyName: Schema.String,
          NewDBProxyName: Schema.optionalKey(Schema.String),
          Auth: Schema.optionalKey(Schema.Array(UserAuthConfigSchema)),
          RequireTLS: Schema.optionalKey(Schema.Boolean),
          IdleClientTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          DebugLogging: Schema.optionalKey(Schema.Boolean),
          RoleArn: Schema.optionalKey(Schema.String),
          SecurityGroups: Schema.optionalKey(Schema.Array(StringSchema)),
          Action: Schema.Literal('ModifyDBProxy'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBProxy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyDBProxy'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
