import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionModifyVpnConnectionRouter = t.router({
  getActionModifyVpnConnection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          VpnConnectionId: Schema.String,
          TransitGatewayId: Schema.optionalKey(Schema.String),
          CustomerGatewayId: Schema.optionalKey(Schema.String),
          VpnGatewayId: Schema.optionalKey(Schema.String),
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('ModifyVpnConnection'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpnConnection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyVpnConnection'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
