import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDisableTransitGatewayRouteTablePropagationRouter = t.router({
  getActionDisableTransitGatewayRouteTablePropagation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TransitGatewayRouteTableId: Schema.String,
          TransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
          DryRun: Schema.optionalKey(Schema.Boolean),
          TransitGatewayRouteTableAnnouncementId: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DisableTransitGatewayRouteTablePropagation'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableTransitGatewayRouteTablePropagation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DisableTransitGatewayRouteTablePropagation'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
