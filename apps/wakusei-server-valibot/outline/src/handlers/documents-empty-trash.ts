import { os } from '@orpc/server'
import * as v from 'valibot'

export const postDocumentsEmptyTrash = os
  .route({
    method: 'POST',
    path: '/documents.empty_trash',
    tags: ['Documents'],
    summary: 'Empty trash',
    description:
      'Permanently delete all documents in the trash. This action is irreversible. Only available to admin users.',
  })
  .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
