import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateConnectAttachmentResponseSchema,
  GetConnectAttachmentResponseSchema,
  TagSchema,
  TunnelProtocolSchema,
} from '../components'

const t = initTRPC.create()

export const connectAttachmentsRouter = t.router({
  postConnectAttachments: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectAttachmentsAttachmentId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
