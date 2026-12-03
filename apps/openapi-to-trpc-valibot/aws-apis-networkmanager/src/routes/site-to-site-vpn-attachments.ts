import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateSiteToSiteVpnAttachmentResponseSchema,
  GetSiteToSiteVpnAttachmentResponseSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const siteToSiteVpnAttachmentsRouter = t.router({
  postSiteToSiteVpnAttachments: t.procedure
    .input(
      v.object({
        CoreNetworkId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^core-network-([0-9a-f]{8,17})$/),
            v.minCodePoints(0),
            v.maxCodePoints(50),
          ),
          v.description(
            "The ID of a core network where you're creating a site-to-site VPN attachment.",
          ),
        ),
        VpnConnectionArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpn-connection\/vpn-[0-9a-f]{8,17}$/,
            ),
            v.minCodePoints(0),
            v.maxCodePoints(500),
          ),
          v.description('The ARN identifying the VPN attachment.'),
        ),
        Tags: v.optional(
          v.pipe(v.array(TagSchema), v.description('The tags associated with the request.')),
        ),
        ClientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description('The client token associated with the request.'),
          ),
        ),
      }),
    )
    .output(CreateSiteToSiteVpnAttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSiteToSiteVpnAttachmentsAttachmentId: t.procedure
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
    .output(GetSiteToSiteVpnAttachmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
