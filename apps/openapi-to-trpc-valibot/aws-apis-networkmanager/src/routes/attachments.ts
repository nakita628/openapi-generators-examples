import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAttachmentsAttachmentId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttachments: t.procedure
    .input(
      v.partial(
        v.object({
          coreNetworkId: v.pipe(
            v.string(),
            v.regex(/^core-network-([0-9a-f]{8,17})$/),
            v.minCodePoints(0),
            v.maxCodePoints(50),
          ),
          attachmentType: v.picklist([
            'CONNECT',
            'SITE_TO_SITE_VPN',
            'VPC',
            'TRANSIT_GATEWAY_ROUTE_TABLE',
          ]),
          edgeLocation: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(1),
            v.maxCodePoints(63),
          ),
          state: v.picklist([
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
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          nextToken: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(2048),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListAttachmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttachmentsAttachmentIdReject: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
