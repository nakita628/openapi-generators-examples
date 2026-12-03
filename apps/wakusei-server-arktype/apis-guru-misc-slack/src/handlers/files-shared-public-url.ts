import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsFileSchema } from '../components'

export const postFilesSharedPublicURL = os
  .route({
    method: 'POST',
    path: '/files.sharedPublicURL',
    tags: ['files'],
    description: 'Enables a file for public/external sharing.',
    successDescription: 'Typical success response',
  })
  .output(
    type({ file: ObjsFileSchema, ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from files.sharedPublicURL method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
