import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AcceptAttachmentResponseSchema,
  DeleteAttachmentResponseSchema,
  ListAttachmentsResponseSchema,
  RejectAttachmentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const attachmentsRouter = t.router({
  postAttachmentsAttachmentIdAccept: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAttachmentsAttachmentId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttachments: t.procedure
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
        maxResults: z.int().min(1).max(500).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttachmentsAttachmentIdReject: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
