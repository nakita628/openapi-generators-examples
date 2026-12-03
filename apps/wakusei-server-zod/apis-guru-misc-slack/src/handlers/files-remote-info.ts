import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      token: z.string().exactOptional(),
      file: z.string().exactOptional(),
      external_id: z.string().exactOptional(),
    }),
  )
  .output(
    z
      .looseObject({ ok: DefsOkTrueSchema })
      .meta({
        description:
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
