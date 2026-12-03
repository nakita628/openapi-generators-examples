import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionCreateClientVpnRouteRouter = t.router({
  getActionCreateClientVpnRoute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClientVpnEndpointId: Schema.String,
          DestinationCidrBlock: Schema.String,
          TargetVpcSubnetId: Schema.String,
          Description: Schema.optionalKey(Schema.String),
          ClientToken: Schema.optionalKey(Schema.String),
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('CreateClientVpnRoute'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateClientVpnRoute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateClientVpnRoute'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
