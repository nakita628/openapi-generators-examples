import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const ActionCreateTransitGatewayRouter = t.router({
  getActionCreateTransitGateway: t.procedure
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
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('CreateTransitGateway'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTransitGateway: t.procedure
    .input(
      z.object({ Action: z.literal('CreateTransitGateway'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
