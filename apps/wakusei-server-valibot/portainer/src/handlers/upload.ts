import { os } from '@orpc/server'
import * as v from 'valibot'

export const postUploadTlsCertificate = os
  .route({
    method: 'POST',
    path: '/upload/tls/{certificate}',
    tags: ['upload'],
    summary: 'Upload TLS files',
    description:
      'Use this environment(endpoint) to upload TLS files.\n**Access policy**: administrator',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ certificate: v.picklist(['ca', 'cert', 'key']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
