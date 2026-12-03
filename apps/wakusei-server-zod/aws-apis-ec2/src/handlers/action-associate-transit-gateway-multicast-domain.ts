import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      TransitGatewayMulticastDomainId: z.string(),
      TransitGatewayAttachmentId: z.string(),
      SubnetIds: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(SubnetIdSchema, z.any())),
      ),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('AssociateTransitGatewayMulticastDomain'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('AssociateTransitGatewayMulticastDomain'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
