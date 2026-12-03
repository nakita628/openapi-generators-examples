import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      PeeringId: type('string')
        .and(/^peering-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The ID of the peer for the '),
      TransitGatewayRouteTableArn: type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(
          'The ARN of the transit gateway route table for the attachment request. For example, <code>"TransitGatewayRouteTableArn": "arn:aws:ec2:us-west-2:123456789012:transit-gateway-route-table/tgw-rtb-9876543210123456"</code>.',
        ),
      'Tags?': type(TagSchema)
        .array()
        .describe('The list of key-value tags associated with the request.'),
      'ClientToken?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The client token associated with the request.'),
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
    type({
      attachmentId: type('string')
        .and(/^attachment-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(GetTransitGatewayRouteTableAttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
