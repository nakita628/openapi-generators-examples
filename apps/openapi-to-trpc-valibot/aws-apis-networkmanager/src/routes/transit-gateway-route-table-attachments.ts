import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateTransitGatewayRouteTableAttachmentResponseSchema,
  GetTransitGatewayRouteTableAttachmentResponseSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const transitGatewayRouteTableAttachmentsRouter = t.router({
  postTransitGatewayRouteTableAttachments: t.procedure
    .input(
      v.object({
        PeeringId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^peering-([0-9a-f]{8,17})$/),
            v.minCodePoints(0),
            v.maxCodePoints(50),
          ),
          v.description('The ID of the peer for the '),
        ),
        TransitGatewayRouteTableArn: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(500)),
          v.description(
            'The ARN of the transit gateway route table for the attachment request. For example, <code>"TransitGatewayRouteTableArn": "arn:aws:ec2:us-west-2:123456789012:transit-gateway-route-table/tgw-rtb-9876543210123456"</code>.',
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('The list of key-value tags associated with the request.'),
          ),
        ),
        ClientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description('The client token associated with the request.'),
          ),
        ),
      }),
    )
    .output(CreateTransitGatewayRouteTableAttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransitGatewayRouteTableAttachmentsAttachmentId: t.procedure
    .input(
      v.object({
        attachmentId: v.pipe(
          v.string(),
          v.regex(/^attachment-([0-9a-f]{8,17})$/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    )
    .output(GetTransitGatewayRouteTableAttachmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
