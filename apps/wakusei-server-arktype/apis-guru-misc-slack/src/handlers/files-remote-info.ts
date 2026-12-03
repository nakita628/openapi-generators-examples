import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({ 'token?': type('string'), 'file?': type('string'), 'external_id?': type('string') }),
  )
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
