import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const postFilesRemoteUpdate = os
  .route({
    method: 'POST',
    path: '/files.remote.update',
    tags: ['files.remote', 'files'],
    description: 'Updates an existing remote file.',
    successDescription: 'Typical success response',
  })
  .output(
    z
      .looseObject({ ok: DefsOkTrueSchema })
      .meta({
        description:
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
