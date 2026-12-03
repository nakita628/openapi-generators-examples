import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response files.delete method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
