import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      attachmentId: type('string')
        .and(/^attachment-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
    type({
      attachmentId: type('string')
        .and(/^attachment-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
    type({
      'coreNetworkId?': type('string')
        .and(/^core-network-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'attachmentType?': type(
        "'CONNECT' | 'SITE_TO_SITE_VPN' | 'VPC' | 'TRANSIT_GATEWAY_ROUTE_TABLE'",
      ),
      'edgeLocation?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      'state?': type(
        "'REJECTED' | 'PENDING_ATTACHMENT_ACCEPTANCE' | 'CREATING' | 'FAILED' | 'AVAILABLE' | 'UPDATING' | 'PENDING_NETWORK_UPDATE' | 'PENDING_TAG_ACCEPTANCE' | 'DELETING'",
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'nextToken?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
    type({
      attachmentId: type('string')
        .and(/^attachment-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(RejectAttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
