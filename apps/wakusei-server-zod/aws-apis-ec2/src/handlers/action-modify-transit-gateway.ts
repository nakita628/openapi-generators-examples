import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AutoAcceptSharedAttachmentsValueSchema,
  DefaultRouteTableAssociationValueSchema,
  DefaultRouteTablePropagationValueSchema,
  DnsSupportValueSchema,
  LongSchema,
  TransitGatewayCidrBlockStringListSchema,
  TransitGatewayRouteTableIdSchema,
  VpnEcmpSupportValueSchema,
} from '../components'

export const getActionModifyTransitGateway = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyTransitGateway',
    description:
      'Modifies the specified transit gateway. When you modify a transit gateway, the modified options are applied to new transit gateway attachments only. Your existing transit gateway attachments are not modified.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayId: z.string(),
      Description: z.string().exactOptional(),
      Options: z
        .object({
          AddTransitGatewayCidrBlocks: z
            .intersection(
              TransitGatewayCidrBlockStringListSchema,
              z
                .any()
                .meta({
                  description:
                    'Adds IPv4 or IPv6 CIDR blocks for the transit gateway. Must be a size /24 CIDR block or larger for IPv4, or a size /64 CIDR block or larger for IPv6.',
                }),
            )
            .exactOptional(),
          RemoveTransitGatewayCidrBlocks: z
            .intersection(
              TransitGatewayCidrBlockStringListSchema,
              z.any().meta({ description: 'Removes CIDR blocks for the transit gateway.' }),
            )
            .exactOptional(),
          VpnEcmpSupport: z
            .intersection(
              VpnEcmpSupportValueSchema,
              z
                .any()
                .meta({ description: 'Enable or disable Equal Cost Multipath Protocol support.' }),
            )
            .exactOptional(),
          DnsSupport: z
            .intersection(
              DnsSupportValueSchema,
              z.any().meta({ description: 'Enable or disable DNS support.' }),
            )
            .exactOptional(),
          AutoAcceptSharedAttachments: z
            .intersection(
              AutoAcceptSharedAttachmentsValueSchema,
              z
                .any()
                .meta({
                  description: 'Enable or disable automatic acceptance of attachment requests.',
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
                    'Enable or disable automatic association with the default association route table.',
                }),
            )
            .exactOptional(),
          AssociationDefaultRouteTableId: z
            .intersection(
              TransitGatewayRouteTableIdSchema,
              z.any().meta({ description: 'The ID of the default association route table.' }),
            )
            .exactOptional(),
          DefaultRouteTablePropagation: z
            .intersection(
              DefaultRouteTablePropagationValueSchema,
              z
                .any()
                .meta({
                  description:
                    'Enable or disable automatic propagation of routes to the default propagation route table.',
                }),
            )
            .exactOptional(),
          PropagationDefaultRouteTableId: z
            .intersection(
              TransitGatewayRouteTableIdSchema,
              z.any().meta({ description: 'The ID of the default propagation route table.' }),
            )
            .exactOptional(),
          AmazonSideAsn: z
            .intersection(
              LongSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A private Autonomous System Number (ASN) for the Amazon side of a BGP session. The range is 64512 to 65534 for 16-bit ASNs and 4200000000 to 4294967294 for 32-bit ASNs.</p> <p>The modify ASN operation is not allowed on a transit gateway with active BGP sessions. You must first delete all transit gateway attachments that have BGP configured prior to modifying the ASN on the transit gateway.</p>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The transit gateway options.' })
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('ModifyTransitGateway'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyTransitGateway = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyTransitGateway',
    description:
      'Modifies the specified transit gateway. When you modify a transit gateway, the modified options are applied to new transit gateway attachments only. Your existing transit gateway attachments are not modified.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ModifyTransitGateway'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
