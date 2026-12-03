import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionAcceptTransitGatewayPeeringAttachmentRouter = t.router({
  getActionAcceptTransitGatewayPeeringAttachment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TransitGatewayAttachmentId: Schema.String,
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('AcceptTransitGatewayPeeringAttachment'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAcceptTransitGatewayPeeringAttachment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('AcceptTransitGatewayPeeringAttachment'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
