import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const getFilesRemoteInfo = os
  .route({
    method: 'GET',
    path: '/files.remote.info',
    tags: ['files.remote', 'files'],
    description: 'Retrieve information about a remote file added to Slack',
    successDescription: 'Typical success response',
  })
  .input(
    v.object({
      token: v.optional(v.string()),
      file: v.optional(v.string()),
      external_id: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.looseObject({ ok: DefsOkTrueSchema }),
      v.description(
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
