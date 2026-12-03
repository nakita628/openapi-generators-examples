import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionAcceptTransitGatewayVpcAttachment = os
  .route({
    method: 'GET',
    path: '/#Action=AcceptTransitGatewayVpcAttachment',
    description:
      '<p>Accepts a request to attach a VPC to a transit gateway.</p> <p>The VPC attachment must be in the <code>pendingAcceptance</code> state. Use <a>DescribeTransitGatewayVpcAttachments</a> to view your pending VPC attachment requests. Use <a>RejectTransitGatewayVpcAttachment</a> to reject a VPC attachment request.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      TransitGatewayAttachmentId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'AcceptTransitGatewayVpcAttachment'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAcceptTransitGatewayVpcAttachment = os
  .route({
    method: 'POST',
    path: '/#Action=AcceptTransitGatewayVpcAttachment',
    description:
      '<p>Accepts a request to attach a VPC to a transit gateway.</p> <p>The VPC attachment must be in the <code>pendingAcceptance</code> state. Use <a>DescribeTransitGatewayVpcAttachments</a> to view your pending VPC attachment requests. Use <a>RejectTransitGatewayVpcAttachment</a> to reject a VPC attachment request.</p>',
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'AcceptTransitGatewayVpcAttachment'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
