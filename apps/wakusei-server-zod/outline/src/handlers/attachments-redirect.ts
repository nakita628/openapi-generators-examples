import { os } from '@orpc/server'
import * as z from 'zod'

export const postAttachmentsRedirect = os
  .route({
    method: 'POST',
    path: '/attachments.redirect',
    tags: ['Attachments'],
    summary: 'Retrieve an attachment',
    description:
      'Load an attachment from where it is stored based on the id. If the attachment is private then a temporary, signed url with embedded credentials is generated on demand.',
    successStatus: 201,
  })
  .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the attachment.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
