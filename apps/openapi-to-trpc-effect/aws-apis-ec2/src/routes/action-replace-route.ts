import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionReplaceRouteRouter = t.router({
  getActionReplaceRoute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DestinationCidrBlock: Schema.optionalKey(Schema.String),
          DestinationIpv6CidrBlock: Schema.optionalKey(Schema.String),
          DestinationPrefixListId: Schema.optionalKey(Schema.String),
          DryRun: Schema.optionalKey(Schema.Boolean),
          VpcEndpointId: Schema.optionalKey(Schema.String),
          EgressOnlyInternetGatewayId: Schema.optionalKey(Schema.String),
          GatewayId: Schema.optionalKey(Schema.String),
          InstanceId: Schema.optionalKey(Schema.String),
          LocalTarget: Schema.optionalKey(Schema.Boolean),
          NatGatewayId: Schema.optionalKey(Schema.String),
          TransitGatewayId: Schema.optionalKey(Schema.String),
          LocalGatewayId: Schema.optionalKey(Schema.String),
          CarrierGatewayId: Schema.optionalKey(Schema.String),
          NetworkInterfaceId: Schema.optionalKey(Schema.String),
          RouteTableId: Schema.String,
          VpcPeeringConnectionId: Schema.optionalKey(Schema.String),
          CoreNetworkArn: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('ReplaceRoute'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReplaceRoute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ReplaceRoute'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
