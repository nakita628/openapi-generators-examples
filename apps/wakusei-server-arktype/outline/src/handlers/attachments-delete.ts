import { os } from '@orpc/server'
import { type } from 'arktype'

export const postAttachmentsDelete = os
  .route({
    method: 'POST',
    path: '/attachments.delete',
    tags: ['Attachments'],
    summary: 'Delete an attachment',
    description:
      'Deleting an attachment is permanent. It will not delete references or links to the attachment that may exist in your documents.',
  })
  .input(type({ id: type('string.uuid').describe('Unique identifier for the attachment.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
