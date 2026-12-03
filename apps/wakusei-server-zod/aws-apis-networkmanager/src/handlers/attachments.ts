import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      attachmentId: z
        .string()
        .regex(/^attachment-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50),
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
    z.object({
      attachmentId: z
        .string()
        .regex(/^attachment-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50),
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
    z.object({
      coreNetworkId: z
        .string()
        .regex(/^core-network-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50)
        .exactOptional(),
      attachmentType: z
        .enum(['CONNECT', 'SITE_TO_SITE_VPN', 'VPC', 'TRANSIT_GATEWAY_ROUTE_TABLE'])
        .exactOptional(),
      edgeLocation: z
        .string()
        .regex(/[\s\S]*/)
        .min(1)
        .max(63)
        .exactOptional(),
      state: z
        .enum([
          'REJECTED',
          'PENDING_ATTACHMENT_ACCEPTANCE',
          'CREATING',
          'FAILED',
          'AVAILABLE',
          'UPDATING',
          'PENDING_NETWORK_UPDATE',
          'PENDING_TAG_ACCEPTANCE',
          'DELETING',
        ])
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(2048)
        .exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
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
    z.object({
      attachmentId: z
        .string()
        .regex(/^attachment-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50),
    }),
  )
  .output(RejectAttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
