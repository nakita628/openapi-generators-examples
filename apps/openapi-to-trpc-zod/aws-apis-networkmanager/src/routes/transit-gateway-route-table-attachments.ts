import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateTransitGatewayRouteTableAttachmentResponseSchema,
  GetTransitGatewayRouteTableAttachmentResponseSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const transitGatewayRouteTableAttachmentsRouter = t.router({
  postTransitGatewayRouteTableAttachments: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransitGatewayRouteTableAttachmentsAttachmentId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
