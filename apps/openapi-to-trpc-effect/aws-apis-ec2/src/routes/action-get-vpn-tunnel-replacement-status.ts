import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionGetVpnTunnelReplacementStatusRouter = t.router({
  getActionGetVpnTunnelReplacementStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          VpnConnectionId: Schema.String,
          VpnTunnelOutsideIpAddress: Schema.String,
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('GetVpnTunnelReplacementStatus'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetVpnTunnelReplacementStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('GetVpnTunnelReplacementStatus'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
