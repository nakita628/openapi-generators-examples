import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      CoreNetworkId: z
        .string()
        .regex(/^core-network-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50)
        .meta({
          description:
            "The ID of a core network where you're creating a site-to-site VPN attachment.",
        }),
      VpnConnectionArn: z
        .string()
        .regex(/^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpn-connection\/vpn-[0-9a-f]{8,17}$/)
        .min(0)
        .max(500)
        .meta({ description: 'The ARN identifying the VPN attachment.' }),
      Tags: z
        .array(TagSchema)
        .meta({ description: 'The tags associated with the request.' })
        .exactOptional(),
      ClientToken: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(256)
        .meta({ description: 'The client token associated with the request.' })
        .exactOptional(),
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
    z.object({
      attachmentId: z
        .string()
        .regex(/^attachment-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50),
    }),
  )
  .output(GetSiteToSiteVpnAttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
