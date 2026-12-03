import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'token?': type('string'),
      'file?': type('string'),
      'external_id?': type('string'),
      'channels?': type('string'),
    }),
  )
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
