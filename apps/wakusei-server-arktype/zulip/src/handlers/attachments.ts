import { os } from '@orpc/server'
import { type } from 'arktype'
import { AttachmentSchema, JsonSuccessBaseSchema, JsonSuccessSchema } from '../components'

export const getAttachments = os
  .route({
    method: 'GET',
    path: '/attachments',
    tags: ['users'],
    summary: 'Get attachments',
    description: 'Fetch metadata on files uploaded by the requesting user.\n',
    successDescription: 'Success.',
  })
  .output(
    type(JsonSuccessBaseSchema).and(
      type({
        'result?': 'unknown',
        'msg?': 'unknown',
        'ignored_parameters_unsupported?': 'unknown',
        'attachments?': type(AttachmentSchema)
          .array()
          .describe(
            'A list of `attachment` objects, each containing\ndetails about a file uploaded by the user.\n',
          ),
        'upload_space_used?': type('number.integer').describe(
          'The total size of all files uploaded by users in the organization,\nin bytes.\n',
        ),
        '+': 'reject',
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAttachmentsAttachmentId = os
  .route({
    method: 'DELETE',
    path: '/attachments/{attachment_id}',
    tags: ['users'],
    summary: 'Delete an attachment',
    description:
      'Delete an uploaded file given its attachment ID.\n\nNote that uploaded files that have been referenced in at least\none message are automatically deleted once the last message\ncontaining a link to them is deleted (whether directly or via\na [message retention policy](/help/message-retention-policy)).\n\nUploaded files that are never used in a message are\nautomatically deleted a few weeks after being uploaded.\n\nAttachment IDs can be contained from [GET /attachments](/api/get-attachments).\n',
    successDescription: 'Success.',
  })
  .input(
    type({
      attachment_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
