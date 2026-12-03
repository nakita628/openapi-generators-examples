import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      TransitGatewayId: type('string'),
      VpcId: type('string'),
      SubnetIds: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(SubnetIdSchema).and('unknown')).array(),
      ),
      'Options?': type({
        'DnsSupport?': type(DnsSupportValueSchema).and(
          type('unknown').describe(
            'Enable or disable DNS support. The default is <code>enable</code>.',
          ),
        ),
        'Ipv6Support?': type(Ipv6SupportValueSchema).and(
          type('unknown').describe(
            'Enable or disable IPv6 support. The default is <code>disable</code>.',
          ),
        ),
        'ApplianceModeSupport?': type(ApplianceModeSupportValueSchema).and(
          type('unknown').describe(
            'Enable or disable support for appliance mode. If enabled, a traffic flow between a source and destination uses the same Availability Zone for the VPC attachment for the lifetime of that flow. The default is <code>disable</code>.',
          ),
        ),
      }).describe('Describes the options for a VPC attachment.'),
      'TagSpecifications?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'CreateTransitGatewayVpcAttachment'"),
      Version: type("'2016-11-15'"),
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
    type({ Action: type("'CreateTransitGatewayVpcAttachment'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
