import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      TransitGatewayAttachmentId: type('string'),
      'AddSubnetIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(SubnetIdSchema).and('unknown')).array(),
      ),
      'RemoveSubnetIds?': type('unknown').pipe(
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
            'Enable or disable IPv6 support. The default is <code>enable</code>.',
          ),
        ),
        'ApplianceModeSupport?': type(ApplianceModeSupportValueSchema).and(
          type('unknown').describe(
            'Enable or disable support for appliance mode. If enabled, a traffic flow between a source and destination uses the same Availability Zone for the VPC attachment for the lifetime of that flow. The default is <code>disable</code>.',
          ),
        ),
      }).describe('Describes the options for a VPC attachment.'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'ModifyTransitGatewayVpcAttachment'"),
      Version: type("'2016-11-15'"),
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
    type({ Action: type("'ModifyTransitGatewayVpcAttachment'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
