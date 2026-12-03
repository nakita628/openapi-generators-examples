import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateSiteToSiteVpnAttachmentResponseSchema,
  GetSiteToSiteVpnAttachmentResponseSchema,
  TagSchema,
} from '../components'

export const postSiteToSiteVpnAttachments = os
  .route({
    method: 'POST',
    path: '/site-to-site-vpn-attachments',
    description:
      'Creates an Amazon Web Services site-to-site VPN attachment on an edge location of a core network.',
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
        v.description(
          "The ID of a core network where you're creating a site-to-site VPN attachment.",
        ),
      ),
      VpnConnectionArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpn-connection\/vpn-[0-9a-f]{8,17}$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSiteToSiteVpnAttachmentsAttachmentId = os
  .route({
    method: 'GET',
    path: '/site-to-site-vpn-attachments/{attachmentId}',
    description: 'Returns information about a site-to-site VPN attachment.',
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
  .output(GetSiteToSiteVpnAttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
