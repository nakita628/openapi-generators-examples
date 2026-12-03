import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const getFilesRemoteShare = os
  .route({
    method: 'GET',
    path: '/files.remote.share',
    tags: ['files.remote', 'files'],
    description: 'Share a remote file into a channel.',
    successDescription: 'Typical success response',
  })
  .input(
    v.object({
      token: v.optional(v.string()),
      file: v.optional(v.string()),
      external_id: v.optional(v.string()),
      channels: v.optional(v.string()),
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
