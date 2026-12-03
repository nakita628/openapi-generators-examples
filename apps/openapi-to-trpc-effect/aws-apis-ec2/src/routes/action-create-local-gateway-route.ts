import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionCreateLocalGatewayRouteRouter = t.router({
  getActionCreateLocalGatewayRoute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DestinationCidrBlock: Schema.optionalKey(Schema.String),
          LocalGatewayRouteTableId: Schema.String,
          LocalGatewayVirtualInterfaceGroupId: Schema.optionalKey(Schema.String),
          DryRun: Schema.optionalKey(Schema.Boolean),
          NetworkInterfaceId: Schema.optionalKey(Schema.String),
          DestinationPrefixListId: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('CreateLocalGatewayRoute'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLocalGatewayRoute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateLocalGatewayRoute'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
