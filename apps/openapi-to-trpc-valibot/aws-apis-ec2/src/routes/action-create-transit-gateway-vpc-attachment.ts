import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        TransitGatewayId: v.string(),
        VpcId: v.string(),
        SubnetIds: v.array(v.intersect([SubnetIdSchema, v.any()])),
        Options: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DnsSupport: v.intersect([
                  DnsSupportValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Enable or disable DNS support. The default is <code>enable</code>.',
                    ),
                  ),
                ]),
                Ipv6Support: v.intersect([
                  Ipv6SupportValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Enable or disable IPv6 support. The default is <code>disable</code>.',
                    ),
                  ),
                ]),
                ApplianceModeSupport: v.intersect([
                  ApplianceModeSupportValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Enable or disable support for appliance mode. If enabled, a traffic flow between a source and destination uses the same Availability Zone for the VPC attachment for the lifetime of that flow. The default is <code>disable</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes the options for a VPC attachment.'),
          ),
        ),
        TagSpecifications: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('CreateTransitGatewayVpcAttachment'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTransitGatewayVpcAttachment: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateTransitGatewayVpcAttachment'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
