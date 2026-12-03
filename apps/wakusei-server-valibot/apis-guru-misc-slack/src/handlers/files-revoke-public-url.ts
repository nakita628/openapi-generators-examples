import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsFileSchema } from '../components'

export const postFilesRevokePublicURL = os
  .route({
    method: 'POST',
    path: '/files.revokePublicURL',
    tags: ['files'],
    description: 'Revokes public/external sharing access for a file',
    successDescription: 'Typical success response',
  })
  .output(
    v.pipe(
      v.strictObject({ file: ObjsFileSchema, ok: DefsOkTrueSchema }),
      v.description('Schema for successful response from files.revokePublicURL method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
