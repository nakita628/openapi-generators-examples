import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      TransitGatewayId: type('string'),
      'Description?': type('string'),
      'Options?': type({
        'AddTransitGatewayCidrBlocks?': type(TransitGatewayCidrBlockStringListSchema).and(
          type('unknown').describe(
            'Adds IPv4 or IPv6 CIDR blocks for the transit gateway. Must be a size /24 CIDR block or larger for IPv4, or a size /64 CIDR block or larger for IPv6.',
          ),
        ),
        'RemoveTransitGatewayCidrBlocks?': type(TransitGatewayCidrBlockStringListSchema).and(
          type('unknown').describe('Removes CIDR blocks for the transit gateway.'),
        ),
        'VpnEcmpSupport?': type(VpnEcmpSupportValueSchema).and(
          type('unknown').describe('Enable or disable Equal Cost Multipath Protocol support.'),
        ),
        'DnsSupport?': type(DnsSupportValueSchema).and(
          type('unknown').describe('Enable or disable DNS support.'),
        ),
        'AutoAcceptSharedAttachments?': type(AutoAcceptSharedAttachmentsValueSchema).and(
          type('unknown').describe(
            'Enable or disable automatic acceptance of attachment requests.',
          ),
        ),
        'DefaultRouteTableAssociation?': type(DefaultRouteTableAssociationValueSchema).and(
          type('unknown').describe(
            'Enable or disable automatic association with the default association route table.',
          ),
        ),
        'AssociationDefaultRouteTableId?': type(TransitGatewayRouteTableIdSchema).and(
          type('unknown').describe('The ID of the default association route table.'),
        ),
        'DefaultRouteTablePropagation?': type(DefaultRouteTablePropagationValueSchema).and(
          type('unknown').describe(
            'Enable or disable automatic propagation of routes to the default propagation route table.',
          ),
        ),
        'PropagationDefaultRouteTableId?': type(TransitGatewayRouteTableIdSchema).and(
          type('unknown').describe('The ID of the default propagation route table.'),
        ),
        'AmazonSideAsn?': type(LongSchema).and(
          type('unknown').describe(
            '<p>A private Autonomous System Number (ASN) for the Amazon side of a BGP session. The range is 64512 to 65534 for 16-bit ASNs and 4200000000 to 4294967294 for 32-bit ASNs.</p> <p>The modify ASN operation is not allowed on a transit gateway with active BGP sessions. You must first delete all transit gateway attachments that have BGP configured prior to modifying the ASN on the transit gateway.</p>',
          ),
        ),
      }).describe('The transit gateway options.'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'ModifyTransitGateway'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'ModifyTransitGateway'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
