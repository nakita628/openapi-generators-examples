import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateTransitGatewayRouteTableAttachmentResponseSchema,
  GetTransitGatewayRouteTableAttachmentResponseSchema,
  TagSchema,
} from '../components'

export const postTransitGatewayRouteTableAttachments = os
  .route({
    method: 'POST',
    path: '/transit-gateway-route-table-attachments',
    description: 'Creates a transit gateway route table attachment.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      PeeringId: z
        .string()
        .regex(/^peering-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50)
        .meta({ description: 'The ID of the peer for the ' }),
      TransitGatewayRouteTableArn: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(500)
        .meta({
          description:
            'The ARN of the transit gateway route table for the attachment request. For example, <code>"TransitGatewayRouteTableArn": "arn:aws:ec2:us-west-2:123456789012:transit-gateway-route-table/tgw-rtb-9876543210123456"</code>.',
        }),
      Tags: z
        .array(TagSchema)
        .meta({ description: 'The list of key-value tags associated with the request.' })
        .exactOptional(),
      ClientToken: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(256)
        .meta({ description: 'The client token associated with the request.' })
        .exactOptional(),
    }),
  )
  .output(CreateTransitGatewayRouteTableAttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransitGatewayRouteTableAttachmentsAttachmentId = os
  .route({
    method: 'GET',
    path: '/transit-gateway-route-table-attachments/{attachmentId}',
    description: 'Returns information about a transit gateway route table attachment.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      attachmentId: z
        .string()
        .regex(/^attachment-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50),
    }),
  )
  .output(GetTransitGatewayRouteTableAttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
