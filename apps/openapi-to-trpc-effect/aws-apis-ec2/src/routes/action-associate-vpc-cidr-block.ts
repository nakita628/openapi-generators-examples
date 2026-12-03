import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionAssociateVpcCidrBlockRouter = t.router({
  getActionAssociateVpcCidrBlock: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AmazonProvidedIpv6CidrBlock: Schema.optionalKey(Schema.Boolean),
          CidrBlock: Schema.optionalKey(Schema.String),
          VpcId: Schema.String,
          Ipv6CidrBlockNetworkBorderGroup: Schema.optionalKey(Schema.String),
          Ipv6Pool: Schema.optionalKey(Schema.String),
          Ipv6CidrBlock: Schema.optionalKey(Schema.String),
          Ipv4IpamPoolId: Schema.optionalKey(Schema.String),
          Ipv4NetmaskLength: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Ipv6IpamPoolId: Schema.optionalKey(Schema.String),
          Ipv6NetmaskLength: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Action: Schema.Literal('AssociateVpcCidrBlock'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateVpcCidrBlock: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('AssociateVpcCidrBlock'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
