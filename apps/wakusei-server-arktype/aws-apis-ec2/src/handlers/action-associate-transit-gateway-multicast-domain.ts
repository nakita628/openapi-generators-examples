import { os } from '@orpc/server'
import { type } from 'arktype'
import { SubnetIdSchema } from '../components'

export const getActionAssociateTransitGatewayMulticastDomain = os
  .route({
    method: 'GET',
    path: '/#Action=AssociateTransitGatewayMulticastDomain',
    description:
      '<p>Associates the specified subnets and transit gateway attachments with the specified transit gateway multicast domain.</p> <p>The transit gateway attachment must be in the available state before you can add a resource. Use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeTransitGatewayAttachments.html">DescribeTransitGatewayAttachments</a> to see the state of the attachment.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      TransitGatewayMulticastDomainId: type('string'),
      TransitGatewayAttachmentId: type('string'),
      SubnetIds: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(SubnetIdSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'AssociateTransitGatewayMulticastDomain'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAssociateTransitGatewayMulticastDomain = os
  .route({
    method: 'POST',
    path: '/#Action=AssociateTransitGatewayMulticastDomain',
    description:
      '<p>Associates the specified subnets and transit gateway attachments with the specified transit gateway multicast domain.</p> <p>The transit gateway attachment must be in the available state before you can add a resource. Use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeTransitGatewayAttachments.html">DescribeTransitGatewayAttachments</a> to see the state of the attachment.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'AssociateTransitGatewayMulticastDomain'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
