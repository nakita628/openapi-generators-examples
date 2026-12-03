import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ApplianceModeSupportValueSchema,
  DnsSupportValueSchema,
  Ipv6SupportValueSchema,
  SubnetIdSchema,
  TagSpecificationSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateTransitGatewayVpcAttachmentRouter = t.router({
  getActionCreateTransitGatewayVpcAttachment: t.procedure
    .input(
      z.object({
        TransitGatewayId: z.string(),
        VpcId: z.string(),
        SubnetIds: z.array(z.intersection(SubnetIdSchema, z.any())),
        Options: z
          .object({
            DnsSupport: z
              .intersection(
                DnsSupportValueSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Enable or disable DNS support. The default is <code>enable</code>.',
                  }),
              )
              .exactOptional(),
            Ipv6Support: z
              .intersection(
                Ipv6SupportValueSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Enable or disable IPv6 support. The default is <code>disable</code>.',
                  }),
              )
              .exactOptional(),
            ApplianceModeSupport: z
              .intersection(
                ApplianceModeSupportValueSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Enable or disable support for appliance mode. If enabled, a traffic flow between a source and destination uses the same Availability Zone for the VPC attachment for the lifetime of that flow. The default is <code>disable</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the options for a VPC attachment.' })
          .exactOptional(),
        TagSpecifications: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('CreateTransitGatewayVpcAttachment'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTransitGatewayVpcAttachment: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateTransitGatewayVpcAttachment'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
