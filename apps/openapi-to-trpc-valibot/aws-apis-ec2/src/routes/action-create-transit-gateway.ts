import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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

const t = initTRPC.create()

export const ActionCreateTransitGatewayRouter = t.router({
  getActionCreateTransitGateway: t.procedure
    .input(
      v.object({
        Description: v.optional(v.string()),
        Options: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AmazonSideAsn: v.intersect([
                  LongSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A private Autonomous System Number (ASN) for the Amazon side of a BGP session. The range is 64512 to 65534 for 16-bit ASNs and 4200000000 to 4294967294 for 32-bit ASNs. The default is <code>64512</code>.',
                    ),
                  ),
                ]),
                AutoAcceptSharedAttachments: v.intersect([
                  AutoAcceptSharedAttachmentsValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Enable or disable automatic acceptance of attachment requests. Disabled by default.',
                    ),
                  ),
                ]),
                DefaultRouteTableAssociation: v.intersect([
                  DefaultRouteTableAssociationValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Enable or disable automatic association with the default association route table. Enabled by default.',
                    ),
                  ),
                ]),
                DefaultRouteTablePropagation: v.intersect([
                  DefaultRouteTablePropagationValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Enable or disable automatic propagation of routes to the default propagation route table. Enabled by default.',
                    ),
                  ),
                ]),
                VpnEcmpSupport: v.intersect([
                  VpnEcmpSupportValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Enable or disable Equal Cost Multipath Protocol support. Enabled by default.',
                    ),
                  ),
                ]),
                DnsSupport: v.intersect([
                  DnsSupportValueSchema,
                  v.pipe(
                    v.any(),
                    v.description('Enable or disable DNS support. Enabled by default.'),
                  ),
                ]),
                MulticastSupport: v.intersect([
                  MulticastSupportValueSchema,
                  v.pipe(
                    v.any(),
                    v.description('Indicates whether multicast is enabled on the transit gateway'),
                  ),
                ]),
                TransitGatewayCidrBlocks: v.intersect([
                  TransitGatewayCidrBlockStringListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'One or more IPv4 or IPv6 CIDR blocks for the transit gateway. Must be a size /24 CIDR block or larger for IPv4, or a size /64 CIDR block or larger for IPv6.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes the options for a transit gateway.'),
          ),
        ),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('CreateTransitGateway'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTransitGateway: t.procedure
    .input(
      v.object({ Action: v.literal('CreateTransitGateway'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
