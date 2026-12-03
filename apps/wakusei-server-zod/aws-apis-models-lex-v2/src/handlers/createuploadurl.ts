import { os } from '@orpc/server'
import { CreateUploadUrlResponseSchema } from '../components'

export const postCreateuploadurl = os
  .route({
    method: 'POST',
    path: '/createuploadurl/',
    description:
      'Gets a pre-signed S3 write URL that you use to upload the zip archive when importing a bot or a bot locale. ',
    successDescription: 'Success',
  })
  .output(CreateUploadUrlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
