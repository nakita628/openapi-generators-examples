import { os } from '@orpc/server'
import * as z from 'zod'

export const postAttachmentsDelete = os
  .route({
    method: 'POST',
    path: '/attachments.delete',
    tags: ['Attachments'],
    summary: 'Delete an attachment',
    description:
      'Deleting an attachment is permanent. It will not delete references or links to the attachment that may exist in your documents.',
  })
  .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the attachment.' }) }))
  .output(
    z.object({
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
