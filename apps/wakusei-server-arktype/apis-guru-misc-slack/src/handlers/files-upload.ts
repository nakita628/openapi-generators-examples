import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsFileSchema } from '../components'

export const postFilesUpload = os
  .route({
    method: 'POST',
    path: '/files.upload',
    tags: ['files'],
    description: 'Uploads or creates a file.',
    successDescription:
      'Success response after uploading a file to a channel with an initial message',
  })
  .output(
    type({ file: ObjsFileSchema, ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response files.upload method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
