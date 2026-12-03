import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionAcceptTransitGatewayVpcAttachment = os
  .route({
    method: 'GET',
    path: '/#Action=AcceptTransitGatewayVpcAttachment',
    description:
      '<p>Accepts a request to attach a VPC to a transit gateway.</p> <p>The VPC attachment must be in the <code>pendingAcceptance</code> state. Use <a>DescribeTransitGatewayVpcAttachments</a> to view your pending VPC attachment requests. Use <a>RejectTransitGatewayVpcAttachment</a> to reject a VPC attachment request.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayAttachmentId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('AcceptTransitGatewayVpcAttachment'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('AcceptTransitGatewayVpcAttachment'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
