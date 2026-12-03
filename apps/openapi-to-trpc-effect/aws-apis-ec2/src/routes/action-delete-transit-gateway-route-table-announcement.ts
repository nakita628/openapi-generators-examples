import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteTransitGatewayRouteTableAnnouncementRouter = t.router({
  getActionDeleteTransitGatewayRouteTableAnnouncement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TransitGatewayRouteTableAnnouncementId: Schema.String,
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('DeleteTransitGatewayRouteTableAnnouncement'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTransitGatewayRouteTableAnnouncement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteTransitGatewayRouteTableAnnouncement'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
