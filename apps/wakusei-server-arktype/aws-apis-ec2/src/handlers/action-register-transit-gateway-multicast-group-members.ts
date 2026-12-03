import { os } from '@orpc/server'
import { type } from 'arktype'
import { NetworkInterfaceIdSchema } from '../components'

export const getActionRegisterTransitGatewayMulticastGroupMembers = os
  .route({
    method: 'GET',
    path: '/#Action=RegisterTransitGatewayMulticastGroupMembers',
    description:
      '<p>Registers members (network interfaces) with the transit gateway multicast group. A member is a network interface associated with a supported EC2 instance that receives multicast traffic. For information about supported instances, see <a href="https://docs.aws.amazon.com/vpc/latest/tgw/transit-gateway-limits.html#multicast-limits">Multicast Consideration</a> in <i>Amazon VPC Transit Gateways</i>.</p> <p>After you add the members, use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SearchTransitGatewayMulticastGroups.html">SearchTransitGatewayMulticastGroups</a> to verify that the members were added to the transit gateway multicast group.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      TransitGatewayMulticastDomainId: type('string'),
      'GroupIpAddress?': type('string'),
      NetworkInterfaceIds: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(NetworkInterfaceIdSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'RegisterTransitGatewayMulticastGroupMembers'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRegisterTransitGatewayMulticastGroupMembers = os
  .route({
    method: 'POST',
    path: '/#Action=RegisterTransitGatewayMulticastGroupMembers',
    description:
      '<p>Registers members (network interfaces) with the transit gateway multicast group. A member is a network interface associated with a supported EC2 instance that receives multicast traffic. For information about supported instances, see <a href="https://docs.aws.amazon.com/vpc/latest/tgw/transit-gateway-limits.html#multicast-limits">Multicast Consideration</a> in <i>Amazon VPC Transit Gateways</i>.</p> <p>After you add the members, use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SearchTransitGatewayMulticastGroups.html">SearchTransitGatewayMulticastGroups</a> to verify that the members were added to the transit gateway multicast group.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'RegisterTransitGatewayMulticastGroupMembers'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
