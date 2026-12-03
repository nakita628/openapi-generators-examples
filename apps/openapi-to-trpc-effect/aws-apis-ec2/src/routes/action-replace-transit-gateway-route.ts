import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionReplaceTransitGatewayRouteRouter = t.router({
  getActionReplaceTransitGatewayRoute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DestinationCidrBlock: Schema.String,
          TransitGatewayRouteTableId: Schema.String,
          TransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
          Blackhole: Schema.optionalKey(Schema.Boolean),
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('ReplaceTransitGatewayRoute'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReplaceTransitGatewayRoute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ReplaceTransitGatewayRoute'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
