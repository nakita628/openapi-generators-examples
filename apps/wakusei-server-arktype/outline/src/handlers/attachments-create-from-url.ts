import { os } from '@orpc/server'
import { type } from 'arktype'
import { AttachmentSchema } from '../components'

export const postAttachmentsCreateFromUrl = os
  .route({
    method: 'POST',
    path: '/attachments.createFromUrl',
    tags: ['Attachments'],
    summary: 'Create an attachment from a URL',
    description:
      'Fetch a file from a remote URL and store it as an attachment. Unlike `attachments.create`, the server downloads and uploads the file, so the returned attachment is immediately available.',
  })
  .input(
    type({
      url: type('string.url').describe('The remote URL to fetch the file from.'),
      'documentId?': type('string.uuid').describe(
        'Identifier for the associated document, if any.',
      ),
      'id?': type('string.uuid').describe(
        'An optional client-generated identifier for the attachment.',
      ),
    }),
  )
  .output(type({ 'data?': AttachmentSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
