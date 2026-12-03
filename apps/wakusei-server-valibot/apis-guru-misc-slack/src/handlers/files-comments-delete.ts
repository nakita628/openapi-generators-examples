import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const postFilesCommentsDelete = os
  .route({
    method: 'POST',
    path: '/files.comments.delete',
    tags: ['files.comments', 'files'],
    description: 'Deletes an existing comment on a file.',
    successDescription: 'Standard success response is very simple',
  })
  .output(
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema }),
      v.description('Schema for successful response files.comments.delete method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
