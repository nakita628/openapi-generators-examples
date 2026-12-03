import { os } from '@orpc/server'
import * as v from 'valibot'
import { NetworkInterfaceIdSchema } from '../components'

export const getActionRegisterTransitGatewayMulticastGroupSources = os
  .route({
    method: 'GET',
    path: '/#Action=RegisterTransitGatewayMulticastGroupSources',
    description:
      '<p>Registers sources (network interfaces) with the specified transit gateway multicast group.</p> <p>A multicast source is a network interface attached to a supported instance that sends multicast traffic. For information about supported instances, see <a href="https://docs.aws.amazon.com/vpc/latest/tgw/transit-gateway-limits.html#multicast-limits">Multicast Considerations</a> in <i>Amazon VPC Transit Gateways</i>.</p> <p>After you add the source, use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SearchTransitGatewayMulticastGroups.html">SearchTransitGatewayMulticastGroups</a> to verify that the source was added to the multicast group.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TransitGatewayMulticastDomainId: v.string(),
      GroupIpAddress: v.optional(v.string()),
      NetworkInterfaceIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([NetworkInterfaceIdSchema, v.any()])),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('RegisterTransitGatewayMulticastGroupSources'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRegisterTransitGatewayMulticastGroupSources = os
  .route({
    method: 'POST',
    path: '/#Action=RegisterTransitGatewayMulticastGroupSources',
    description:
      '<p>Registers sources (network interfaces) with the specified transit gateway multicast group.</p> <p>A multicast source is a network interface attached to a supported instance that sends multicast traffic. For information about supported instances, see <a href="https://docs.aws.amazon.com/vpc/latest/tgw/transit-gateway-limits.html#multicast-limits">Multicast Considerations</a> in <i>Amazon VPC Transit Gateways</i>.</p> <p>After you add the source, use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SearchTransitGatewayMulticastGroups.html">SearchTransitGatewayMulticastGroups</a> to verify that the source was added to the multicast group.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('RegisterTransitGatewayMulticastGroupSources'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
