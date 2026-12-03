import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionModifyVpnConnectionOptionsRouter = t.router({
  getActionModifyVpnConnectionOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          VpnConnectionId: Schema.String,
          LocalIpv4NetworkCidr: Schema.optionalKey(Schema.String),
          RemoteIpv4NetworkCidr: Schema.optionalKey(Schema.String),
          LocalIpv6NetworkCidr: Schema.optionalKey(Schema.String),
          RemoteIpv6NetworkCidr: Schema.optionalKey(Schema.String),
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('ModifyVpnConnectionOptions'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpnConnectionOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyVpnConnectionOptions'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
