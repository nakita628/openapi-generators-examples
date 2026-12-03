import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateConnectAttachmentResponseSchema,
  GetConnectAttachmentResponseSchema,
  TagSchema,
  TunnelProtocolSchema,
} from '../components'

export const postConnectAttachments = os
  .route({
    method: 'POST',
    path: '/connect-attachments',
    description:
      '<p>Creates a core network Connect attachment from a specified core network attachment. </p> <p>A core network Connect attachment is a GRE-based tunnel attachment that you can use to establish a connection between a core network and an appliance. A core network Connect attachment uses an existing VPC attachment as the underlying transport mechanism.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CoreNetworkId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^core-network-([0-9a-f]{8,17})$/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        v.description('The ID of a core network where you want to create the attachment. '),
      ),
      EdgeLocation: v.pipe(
        v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(63)),
        v.description('The Region where the edge is located.'),
      ),
      TransportAttachmentId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^attachment-([0-9a-f]{8,17})$/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        v.description('The ID of the attachment between the two connections.'),
      ),
      Options: v.pipe(
        v.partial(
          v.object({
            Protocol: v.intersect([
              TunnelProtocolSchema,
              v.pipe(v.any(), v.description('The protocol used for the attachment connection.')),
            ]),
          }),
        ),
        v.description('Describes a core network Connect attachment options.'),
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
  .output(CreateConnectAttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectAttachmentsAttachmentId = os
  .route({
    method: 'GET',
    path: '/connect-attachments/{attachmentId}',
    description: 'Returns information about a core network Connect attachment.',
    successDescription: 'Success',
  })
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
  .output(GetConnectAttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
