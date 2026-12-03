import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AcceptAttachmentResponseSchema,
  DeleteAttachmentResponseSchema,
  ListAttachmentsResponseSchema,
  RejectAttachmentResponseSchema,
} from '../components'

export const postAttachmentsAttachmentIdAccept = os
  .route({
    method: 'POST',
    path: '/attachments/{attachmentId}/accept',
    description:
      '<p>Accepts a core network attachment request. </p> <p>Once the attachment request is accepted by a core network owner, the attachment is created and connected to a core network.</p>',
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
  .output(AcceptAttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAttachmentsAttachmentId = os
  .route({
    method: 'DELETE',
    path: '/attachments/{attachmentId}',
    description: 'Deletes an attachment. Supports all attachment types.',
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
  .output(DeleteAttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAttachments = os
  .route({
    method: 'GET',
    path: '/attachments',
    description: 'Returns a list of core network attachments.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      coreNetworkId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^core-network-([0-9a-f]{8,17})$/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      ),
      attachmentType: v.optional(
        v.picklist(['CONNECT', 'SITE_TO_SITE_VPN', 'VPC', 'TRANSIT_GATEWAY_ROUTE_TABLE']),
      ),
      edgeLocation: v.optional(
        v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(63)),
      ),
      state: v.optional(
        v.picklist([
          'REJECTED',
          'PENDING_ATTACHMENT_ACCEPTANCE',
          'CREATING',
          'FAILED',
          'AVAILABLE',
          'UPDATING',
          'PENDING_NETWORK_UPDATE',
          'PENDING_TAG_ACCEPTANCE',
          'DELETING',
        ]),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
      ),
      nextToken: v.optional(
        v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(2048)),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListAttachmentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAttachmentsAttachmentIdReject = os
  .route({
    method: 'POST',
    path: '/attachments/{attachmentId}/reject',
    description: 'Rejects a core network attachment request.',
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
  .output(RejectAttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
