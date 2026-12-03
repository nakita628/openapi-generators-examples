import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ApplianceModeSupportValueSchema,
  DnsSupportValueSchema,
  Ipv6SupportValueSchema,
  SubnetIdSchema,
  TagSpecificationSchema,
} from '../components'

export const getActionCreateTransitGatewayVpcAttachment = os
  .route({
    method: 'GET',
    path: '/#Action=CreateTransitGatewayVpcAttachment',
    description:
      '<p>Attaches the specified VPC to the specified transit gateway.</p> <p>If you attach a VPC with a CIDR range that overlaps the CIDR range of a VPC that is already attached, the new VPC CIDR range is not propagated to the default propagation route table.</p> <p>To send VPC traffic to an attached transit gateway, add a route to the VPC route table using <a>CreateRoute</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayId: z.string(),
      VpcId: z.string(),
      SubnetIds: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(SubnetIdSchema, z.any())),
      ),
      Options: z
        .object({
          DnsSupport: z
            .intersection(
              DnsSupportValueSchema,
              z
                .any()
                .meta({
                  description: 'Enable or disable DNS support. The default is <code>enable</code>.',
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
      TagSpecifications: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('CreateTransitGatewayVpcAttachment'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateTransitGatewayVpcAttachment = os
  .route({
    method: 'POST',
    path: '/#Action=CreateTransitGatewayVpcAttachment',
    description:
      '<p>Attaches the specified VPC to the specified transit gateway.</p> <p>If you attach a VPC with a CIDR range that overlaps the CIDR range of a VPC that is already attached, the new VPC CIDR range is not propagated to the default propagation route table.</p> <p>To send VPC traffic to an attached transit gateway, add a route to the VPC route table using <a>CreateRoute</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('CreateTransitGatewayVpcAttachment'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
