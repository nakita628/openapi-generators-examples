import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The remote URL to fetch the file from.'),
      ),
      documentId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Identifier for the associated document, if any.'),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('An optional client-generated identifier for the attachment.'),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: AttachmentSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
