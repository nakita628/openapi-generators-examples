import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteTransitGatewayPrefixListReferenceRouter = t.router({
  getActionDeleteTransitGatewayPrefixListReference: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TransitGatewayRouteTableId: Schema.String,
          PrefixListId: Schema.String,
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('DeleteTransitGatewayPrefixListReference'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTransitGatewayPrefixListReference: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteTransitGatewayPrefixListReference'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
