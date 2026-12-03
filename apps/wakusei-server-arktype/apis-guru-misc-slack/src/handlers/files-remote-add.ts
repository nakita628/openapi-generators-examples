import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const postFilesRemoteAdd = os
  .route({
    method: 'POST',
    path: '/files.remote.add',
    tags: ['files.remote', 'files'],
    description: 'Adds a file from a remote service',
    successDescription: 'Typical success response',
  })
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
