import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ApplianceModeSupportValueSchema,
  DnsSupportValueSchema,
  Ipv6SupportValueSchema,
  SubnetIdSchema,
} from '../components'

export const getActionModifyTransitGatewayVpcAttachment = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyTransitGatewayVpcAttachment',
    description: 'Modifies the specified VPC attachment.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayAttachmentId: z.string(),
      AddSubnetIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(SubnetIdSchema, z.any())),
        )
        .exactOptional(),
      RemoveSubnetIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(SubnetIdSchema, z.any())),
        )
        .exactOptional(),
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
                    'Enable or disable IPv6 support. The default is <code>enable</code>.',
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
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('ModifyTransitGatewayVpcAttachment'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyTransitGatewayVpcAttachment = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyTransitGatewayVpcAttachment',
    description: 'Modifies the specified VPC attachment.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('ModifyTransitGatewayVpcAttachment'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
