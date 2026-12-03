import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AutoAcceptSharedAttachmentsValueSchema,
  DefaultRouteTableAssociationValueSchema,
  DefaultRouteTablePropagationValueSchema,
  DnsSupportValueSchema,
  LongSchema,
  MulticastSupportValueSchema,
  TagSpecificationSchema,
  TransitGatewayCidrBlockStringListSchema,
  VpnEcmpSupportValueSchema,
} from '../components'

export const getActionCreateTransitGateway = os
  .route({
    method: 'GET',
    path: '/#Action=CreateTransitGateway',
    description:
      '<p>Creates a transit gateway.</p> <p>You can use a transit gateway to interconnect your virtual private clouds (VPC) and on-premises networks. After the transit gateway enters the <code>available</code> state, you can attach your VPCs and VPN connections to the transit gateway.</p> <p>To attach your VPCs, use <a>CreateTransitGatewayVpcAttachment</a>.</p> <p>To attach a VPN connection, use <a>CreateCustomerGateway</a> to create a customer gateway and specify the ID of the customer gateway and the ID of the transit gateway in a call to <a>CreateVpnConnection</a>.</p> <p>When you create a transit gateway, we create a default transit gateway route table and use it as the default association route table and the default propagation route table. You can use <a>CreateTransitGatewayRouteTable</a> to create additional transit gateway route tables. If you disable automatic route propagation, we do not create a default transit gateway route table. You can use <a>EnableTransitGatewayRouteTablePropagation</a> to propagate routes from a resource attachment to a transit gateway route table. If you disable automatic associations, you can use <a>AssociateTransitGatewayRouteTable</a> to associate a resource attachment with a transit gateway route table.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Description: z.string().exactOptional(),
      Options: z
        .object({
          AmazonSideAsn: z
            .intersection(
              LongSchema,
              z
                .any()
                .meta({
                  description:
                    'A private Autonomous System Number (ASN) for the Amazon side of a BGP session. The range is 64512 to 65534 for 16-bit ASNs and 4200000000 to 4294967294 for 32-bit ASNs. The default is <code>64512</code>.',
                }),
            )
            .exactOptional(),
          AutoAcceptSharedAttachments: z
            .intersection(
              AutoAcceptSharedAttachmentsValueSchema,
              z
                .any()
                .meta({
                  description:
                    'Enable or disable automatic acceptance of attachment requests. Disabled by default.',
                }),
            )
            .exactOptional(),
          DefaultRouteTableAssociation: z
            .intersection(
              DefaultRouteTableAssociationValueSchema,
              z
                .any()
                .meta({
                  description:
                    'Enable or disable automatic association with the default association route table. Enabled by default.',
                }),
            )
            .exactOptional(),
          DefaultRouteTablePropagation: z
            .intersection(
              DefaultRouteTablePropagationValueSchema,
              z
                .any()
                .meta({
                  description:
                    'Enable or disable automatic propagation of routes to the default propagation route table. Enabled by default.',
                }),
            )
            .exactOptional(),
          VpnEcmpSupport: z
            .intersection(
              VpnEcmpSupportValueSchema,
              z
                .any()
                .meta({
                  description:
                    'Enable or disable Equal Cost Multipath Protocol support. Enabled by default.',
                }),
            )
            .exactOptional(),
          DnsSupport: z
            .intersection(
              DnsSupportValueSchema,
              z.any().meta({ description: 'Enable or disable DNS support. Enabled by default.' }),
            )
            .exactOptional(),
          MulticastSupport: z
            .intersection(
              MulticastSupportValueSchema,
              z
                .any()
                .meta({
                  description: 'Indicates whether multicast is enabled on the transit gateway',
                }),
            )
            .exactOptional(),
          TransitGatewayCidrBlocks: z
            .intersection(
              TransitGatewayCidrBlockStringListSchema,
              z
                .any()
                .meta({
                  description:
                    'One or more IPv4 or IPv6 CIDR blocks for the transit gateway. Must be a size /24 CIDR block or larger for IPv4, or a size /64 CIDR block or larger for IPv6.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Describes the options for a transit gateway.' })
        .exactOptional(),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('CreateTransitGateway'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateTransitGateway = os
  .route({
    method: 'POST',
    path: '/#Action=CreateTransitGateway',
    description:
      '<p>Creates a transit gateway.</p> <p>You can use a transit gateway to interconnect your virtual private clouds (VPC) and on-premises networks. After the transit gateway enters the <code>available</code> state, you can attach your VPCs and VPN connections to the transit gateway.</p> <p>To attach your VPCs, use <a>CreateTransitGatewayVpcAttachment</a>.</p> <p>To attach a VPN connection, use <a>CreateCustomerGateway</a> to create a customer gateway and specify the ID of the customer gateway and the ID of the transit gateway in a call to <a>CreateVpnConnection</a>.</p> <p>When you create a transit gateway, we create a default transit gateway route table and use it as the default association route table and the default propagation route table. You can use <a>CreateTransitGatewayRouteTable</a> to create additional transit gateway route tables. If you disable automatic route propagation, we do not create a default transit gateway route table. You can use <a>EnableTransitGatewayRouteTablePropagation</a> to propagate routes from a resource attachment to a transit gateway route table. If you disable automatic associations, you can use <a>AssociateTransitGatewayRouteTable</a> to associate a resource attachment with a transit gateway route table.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreateTransitGateway'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
