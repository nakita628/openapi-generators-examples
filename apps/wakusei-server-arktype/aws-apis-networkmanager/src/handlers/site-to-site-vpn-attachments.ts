import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      CoreNetworkId: type('string')
        .and(/^core-network-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe("The ID of a core network where you're creating a site-to-site VPN attachment."),
      VpnConnectionArn: type('string')
        .and(/^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpn-connection\/vpn-[0-9a-f]{8,17}$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('The ARN identifying the VPN attachment.'),
      'Tags?': type(TagSchema).array().describe('The tags associated with the request.'),
      'ClientToken?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The client token associated with the request.'),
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
    type({
      attachmentId: type('string')
        .and(/^attachment-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(GetSiteToSiteVpnAttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
