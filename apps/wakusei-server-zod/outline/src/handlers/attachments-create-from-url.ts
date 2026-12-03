import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      url: z.url().meta({ description: 'The remote URL to fetch the file from.' }),
      documentId: z
        .uuid()
        .meta({ description: 'Identifier for the associated document, if any.' })
        .exactOptional(),
      id: z
        .uuid()
        .meta({ description: 'An optional client-generated identifier for the attachment.' })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: AttachmentSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
