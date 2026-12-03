import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionModifyLocalGatewayRouteRouter = t.router({
  getActionModifyLocalGatewayRoute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DestinationCidrBlock: Schema.optionalKey(Schema.String),
          LocalGatewayRouteTableId: Schema.String,
          LocalGatewayVirtualInterfaceGroupId: Schema.optionalKey(Schema.String),
          NetworkInterfaceId: Schema.optionalKey(Schema.String),
          DryRun: Schema.optionalKey(Schema.Boolean),
          DestinationPrefixListId: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('ModifyLocalGatewayRoute'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyLocalGatewayRoute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyLocalGatewayRoute'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
