import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const postFilesDelete = os
  .route({
    method: 'POST',
    path: '/files.delete',
    tags: ['files'],
    description: 'Deletes a file.',
    successDescription: 'Typical success response',
  })
  .output(
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema }),
      v.description('Schema for successful response files.delete method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
