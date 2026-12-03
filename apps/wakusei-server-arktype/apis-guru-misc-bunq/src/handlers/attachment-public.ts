import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AttachmentPublicContentListingSchema,
  AttachmentPublicCreateSchema,
  AttachmentPublicReadSchema,
  AttachmentPublicSchema,
} from '../components'

export const postAttachmentPublic = os
  .route({
    method: 'POST',
    path: '/attachment-public',
    tags: ['attachment-public'],
    description:
      'Create a new public attachment. Create a POST request with a payload that contains a binary representation of the file, without any JSON wrapping. Make sure you define the MIME type (i.e. image/jpeg, or image/png) in the Content-Type header. You are required to provide a description of the attachment using the X-Bunq-Attachment-Description header.',
    successDescription:
      'This call is used to upload an attachment that can be referenced to as an avatar (through the Avatar endpoint) or in a tab sent. Attachments supported are png, jpg and gif.',
  })
  .input(AttachmentPublicSchema)
  .output(AttachmentPublicCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAttachmentPublicAttachmentPublicUUIDContent = os
  .route({
    method: 'GET',
    path: '/attachment-public/{attachment-publicUUID}/content',
    tags: ['content'],
    description: 'Get the raw content of a specific attachment.',
    successDescription:
      'Fetch the raw content of a public attachment with given ID. The raw content is the binary representation of a file, without any JSON wrapping.',
  })
  .input(type({ 'attachment-publicUUID': type('string') }))
  .output(type(AttachmentPublicContentListingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAttachmentPublicItemId = os
  .route({
    method: 'GET',
    path: '/attachment-public/{itemId}',
    tags: ['attachment-public'],
    description:
      "Get a specific attachment's metadata through its UUID. The Content-Type header of the response will describe the MIME type of the attachment file.",
    successDescription:
      'This call is used to upload an attachment that can be referenced to as an avatar (through the Avatar endpoint) or in a tab sent. Attachments supported are png, jpg and gif.',
  })
  .input(
    type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(AttachmentPublicReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
