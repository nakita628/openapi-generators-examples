import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteVpnConnectionRouteRouter = t.router({
  getActionDeleteVpnConnectionRoute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DestinationCidrBlock: Schema.String,
          VpnConnectionId: Schema.String,
          Action: Schema.Literal('DeleteVpnConnectionRoute'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVpnConnectionRoute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteVpnConnectionRoute'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
