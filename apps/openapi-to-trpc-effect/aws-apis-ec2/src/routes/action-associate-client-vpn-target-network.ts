import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionAssociateClientVpnTargetNetworkRouter = t.router({
  getActionAssociateClientVpnTargetNetwork: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClientVpnEndpointId: Schema.String,
          SubnetId: Schema.String,
          ClientToken: Schema.optionalKey(Schema.String),
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('AssociateClientVpnTargetNetwork'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateClientVpnTargetNetwork: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('AssociateClientVpnTargetNetwork'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
