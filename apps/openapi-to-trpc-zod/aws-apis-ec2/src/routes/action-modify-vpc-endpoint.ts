import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BooleanSchema,
  DnsRecordIpTypeSchema,
  RouteTableIdSchema,
  SecurityGroupIdSchema,
  SubnetIdSchema,
} from '../components'

const t = initTRPC.create()

export const ActionModifyVpcEndpointRouter = t.router({
  getActionModifyVpcEndpoint: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        VpcEndpointId: z.string(),
        ResetPolicy: z.boolean().exactOptional(),
        PolicyDocument: z.string().exactOptional(),
        AddRouteTableId: z.array(z.intersection(RouteTableIdSchema, z.any())).exactOptional(),
        RemoveRouteTableId: z.array(z.intersection(RouteTableIdSchema, z.any())).exactOptional(),
        AddSubnetId: z.array(z.intersection(SubnetIdSchema, z.any())).exactOptional(),
        RemoveSubnetId: z.array(z.intersection(SubnetIdSchema, z.any())).exactOptional(),
        AddSecurityGroupId: z.array(z.intersection(SecurityGroupIdSchema, z.any())).exactOptional(),
        RemoveSecurityGroupId: z
          .array(z.intersection(SecurityGroupIdSchema, z.any()))
          .exactOptional(),
        IpAddressType: z.enum(['ipv4', 'dualstack', 'ipv6']).exactOptional(),
        DnsOptions: z
          .object({
            DnsRecordIpType: z
              .intersection(
                DnsRecordIpTypeSchema,
                z.any().meta({ description: 'The DNS records created for the endpoint.' }),
              )
              .exactOptional(),
            PrivateDnsOnlyForInboundResolverEndpoint: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether to enable private DNS only for inbound endpoints. This option is available only for services that support both gateway and interface endpoints. It routes traffic that originates from the VPC to the gateway endpoint and traffic that originates from on-premises to the interface endpoint.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the DNS options for an endpoint.' })
          .exactOptional(),
        PrivateDnsEnabled: z.boolean().exactOptional(),
        Action: z.literal('ModifyVpcEndpoint'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpcEndpoint: t.procedure
    .input(z.object({ Action: z.literal('ModifyVpcEndpoint'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
